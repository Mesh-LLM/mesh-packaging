#!/usr/bin/env -S node --experimental-strip-types
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, relative, resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { pathToFileURL } from "node:url";
import {
  isVulkanToolchainMetadata,
  parseChecksum,
  productBackendForFlavor,
  runTar,
  sha256File,
  sha256Tree,
  validateArchiveEntryTypes,
  validateProductManifest,
  validateRuntimeIdentity,
  validateRuntimeMinGlibc,
  verifyAndExtract,
  verifyDeclaredRuntimeFiles,
} from "./upstream-archive.ts";

const SHA256 = /^[0-9a-f]{64}$/;
const ASSET_NAME = /^[A-Za-z0-9][A-Za-z0-9._+-]*$/;
const VERSION_TAG = /^v\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
const inventoryName = "release-assets.sha256";

type JsonObject = Record<string, unknown>;

function object(value: unknown, label: string): JsonObject {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${label} must be an object`);
  }
  return value as JsonObject;
}

function string(value: unknown, label: string): string {
  if (typeof value !== "string" || !value) throw new Error(`${label} must be a nonempty string`);
  return value;
}

function checkedBytes(path: string, expected: string): Buffer {
  const bytes = readFileSync(path);
  if (!SHA256.test(expected) || createHash("sha256").update(bytes).digest("hex") !== expected) {
    throw new Error(`${basename(path)} does not match the dispatched SHA-256`);
  }
  return bytes;
}

export function releaseInventory(bytes: Buffer): Map<string, string> {
  const contents = bytes.toString("utf8");
  if (!contents.endsWith("\n")) throw new Error("release inventory is missing its final newline");
  const entries = new Map<string, string>();
  let previous = "";
  for (const line of contents.slice(0, -1).split("\n")) {
    const match = /^([0-9a-f]{64})  ([A-Za-z0-9][A-Za-z0-9._+-]*)$/.exec(line);
    if (!match || match[0] !== line || match[2].startsWith(inventoryName)) {
      throw new Error(`invalid release inventory line: ${line.slice(0, 160)}`);
    }
    const [, digest, asset] = match;
    if (previous >= asset) throw new Error("release inventory names must be unique and sorted by byte order");
    entries.set(asset, digest);
    previous = asset;
  }
  return entries;
}

async function verifyAsset(inventory: ReadonlyMap<string, string>, path: string): Promise<string> {
  const asset = basename(path);
  const expected = inventory.get(asset);
  if (!expected) throw new Error(`${asset} is missing from the release inventory`);
  if (await sha256File(path) !== expected) throw new Error(`${asset} does not match the release inventory digest`);
  return expected;
}

type Catalog = { release: string; abi: string; entries: JsonObject[] };

export function readCatalog(bytes: Buffer, tag: string): Catalog {
  const data = object(JSON.parse(bytes.toString("utf8")), "Skippy catalog");
  if (!VERSION_TAG.test(tag) || data.release_version !== tag.slice(1) || data.schema_version !== 2) {
    throw new Error("Skippy catalog version or schema does not match the dispatched release");
  }
  if (!Array.isArray(data.artifacts) || data.artifacts.length === 0) throw new Error("Skippy catalog has no artifacts");
  return {
    release: tag.slice(1),
    abi: string(data.skippy_abi, "Skippy catalog ABI"),
    entries: data.artifacts.map((entry) => object(entry, "Skippy catalog artifact")),
  };
}

type RuntimeEntry = {
  id: string;
  sha256: string;
  url: string;
  files: Record<string, string>;
  tools: Record<string, string>;
  raw: JsonObject;
};

function runtimeDigests(value: unknown, kind: "files" | "tools"): Record<string, string> {
  const entries = object(value ?? {}, `Skippy catalog runtime ${kind}`);
  const pathPattern = kind === "files"
    ? /^(lib|licenses)(\/[A-Za-z0-9][A-Za-z0-9._+-]*)+$/
    : /^tools(\/[A-Za-z0-9][A-Za-z0-9._+-]*)+$/;
  return Object.fromEntries(Object.entries(entries).map(([path, digest]) => {
    if (!pathPattern.test(path) || typeof digest !== "string" || !SHA256.test(digest)) {
      throw new Error(`unsafe or invalid Skippy runtime input: ${path}`);
    }
    return [path, digest];
  }));
}

export function selectRuntime(catalog: Catalog, target: string, flavor: string): RuntimeEntry {
  const kind = productBackendForFlavor(flavor);
  if (!["cpu", "vulkan", "cuda-12", "cuda-13", "rocm", "metal"].includes(flavor)) {
    throw new Error(`unsupported packaging runtime flavor: ${flavor}`);
  }
  const candidates = catalog.entries.filter((entry) => {
    const platform = object(entry.platform, "Skippy runtime platform");
    const backend = object(entry.backend, "Skippy runtime backend");
    return platform.target === target && backend.kind === kind
      && (kind !== "cuda" || object(backend.cuda, "Skippy CUDA metadata").toolkit_major === Number(flavor.slice(5)));
  });
  if (candidates.length !== 1) throw new Error(`expected one Skippy runtime for ${target} ${flavor}, found ${candidates.length}`);
  const raw = candidates[0];
  const id = string(raw.id, "Skippy runtime ID");
  const digest = string(raw.sha256, "Skippy runtime archive digest");
  const url = string(raw.url, "Skippy runtime URL");
  const prefix = `https://github.com/Mesh-LLM/skippy/releases/download/v${catalog.release}/`;
  const name = url.slice(prefix.length);
  if (raw.release_version !== catalog.release || raw.skippy_abi !== catalog.abi
    || !ASSET_NAME.test(id) || !SHA256.test(digest)
    || !url.startsWith(prefix) || !ASSET_NAME.test(name) || !name.endsWith(".tar.gz")) {
    throw new Error("Skippy runtime archive identity does not match the verified catalog");
  }
  const files = runtimeDigests(raw.files, "files");
  if (!Object.keys(files).some((path) => path.startsWith("lib/"))) throw new Error("Skippy runtime has no verified libraries");
  return { id, sha256: digest, url, files, tools: runtimeDigests(raw.tools, "tools"), raw };
}

function downloadRuntime(entry: RuntimeEntry, directory: string): string {
  const archive = resolve(directory, basename(entry.url));
  const result = spawnSync("curl", [
    "--fail", "--location", "--retry", "3", "--max-time", "600",
    "--proto", "=https", "--proto-redir", "=https", "--output", archive, entry.url,
  ], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`could not download the verified Skippy runtime: ${entry.id}`);
  return archive;
}

function runtimeArchiveEntries(archive: string): { root: string; entries: string[] } {
  const names = new Map<string, string>();
  const roots = new Set<string>();
  for (const raw of runTar(["-tzf", archive]).split("\n")) {
    const name = raw.replace(/^\.\//, "").replace(/\/$/, "");
    if (!name || name === ".") continue;
    if (/[\\\x00-\x1f\x7f]/.test(name) || name.split("/").some((part) => !part || part === "." || part === "..")) {
      throw new Error(`unsafe Skippy runtime archive entry: ${raw}`);
    }
    if (names.has(name)) throw new Error(`duplicate Skippy runtime archive entry: ${name}`);
    names.set(name, raw);
    if (!name.startsWith("native-runtimes/")) continue;
    const match = /^native-runtimes\/([A-Za-z0-9][A-Za-z0-9._+-]*)(?:\/(.+))?$/.exec(name);
    if (!match) throw new Error(`invalid Skippy runtime archive path: ${name}`);
    if (match[2] === "manifest.json") roots.add(`native-runtimes/${match[1]}`);
  }
  if (roots.size !== 1) throw new Error("Skippy runtime archive must have exactly one runtime manifest");
  const [root] = roots;
  const entries = [];
  for (const [name, member] of names) {
    if (!name.startsWith("native-runtimes/")) continue;
    if (name !== root && !name.startsWith(`${root}/`)) {
      throw new Error("Skippy runtime archive contains more than one runtime tree");
    }
    entries.push(member);
  }
  return { root, entries };
}

async function extractRuntime(archive: string, entry: RuntimeEntry, directory: string): Promise<string> {
  if (await sha256File(archive) !== entry.sha256) throw new Error("Skippy runtime archive does not match the catalog digest");
  const { root: relativeRoot, entries } = runtimeArchiveEntries(archive);
  validateArchiveEntryTypes(runTar(["-tvzf", archive]).split(/\r?\n/));
  // The list includes directories and descendants. GNU tar must not consume
  // each descendant recursively before it matches that descendant's own entry.
  const list = resolve(directory, "runtime-members.txt");
  writeFileSync(list, `${entries.join("\n")}\n`);
  runTar(["-xzf", archive, "-C", directory, "--no-recursion", "-T", list]);
  const root = resolve(directory, relativeRoot);
  const manifest = object(JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8")), "Skippy runtime manifest");
  const runtime = object(manifest.runtime, "Skippy runtime identity");
  for (const field of ["id", "release_version", "skippy_abi", "backend", "platform", "files", "libraries"] as const) {
    if (!isDeepStrictEqual(runtime[field], entry.raw[field])) {
      throw new Error(`Skippy runtime ${field} does not match the verified catalog`);
    }
  }
  if (!isDeepStrictEqual(runtimeDigests(runtime.tools, "tools"), entry.tools)) {
    throw new Error("Skippy runtime tools do not match the verified catalog");
  }

  const backend = object(runtime.backend, "Skippy runtime backend").kind;
  const files = { ...entry.files, ...entry.tools };
  for (const item of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!item.isFile()) continue;
    const path = relative(root, resolve(item.parentPath, item.name));
    if (!["manifest.json", "README.md", "provenance.json"].includes(path)
      && !isVulkanToolchainMetadata(path, backend) && !Object.hasOwn(files, path)) {
      throw new Error(`Skippy runtime file is absent from the verified catalog: ${path}`);
    }
  }
  for (const [name, expected] of Object.entries(files)) {
    if (await sha256File(resolve(root, name)) !== expected) {
      throw new Error(`Skippy runtime file does not match the catalog digest: ${name}`);
    }
  }
  return root;
}

type ComposeInputs = {
  archive: string;
  checksum: string;
  output: string;
  inventory: ReadonlyMap<string, string>;
  catalog: Catalog;
  meshTag: string;
  target: string;
  flavor: string;
  runtimeArchive?: string;
  keepBundled?: boolean;
};

export async function composeSplitRelease(input: ComposeInputs): Promise<void> {
  const { archive, checksum, output, inventory, catalog, meshTag, target, flavor } = input;
  const hostName = basename(archive);
  if (!VERSION_TAG.test(meshTag) || !/^(?:(x86_64|aarch64)-unknown-linux-gnu|aarch64-apple-darwin)$/.test(target)
    || ![`mesh-llm-${target}.tar.gz`, `mesh-llm-${meshTag}-${target}.tar.gz`].includes(hostName)
    || basename(checksum) !== `${hostName}.sha256`) {
    throw new Error("invalid MeshLLM host archive identity");
  }
  const hostArchiveSha = await verifyAsset(inventory, archive);
  await verifyAsset(inventory, checksum);
  const sourceUrl = `https://github.com/Mesh-LLM/mesh-llm/releases/download/${meshTag}/${hostName}`;
  const entry = selectRuntime(catalog, target, flavor);

  const temporary = mkdtempSync(resolve(tmpdir(), "mesh-llm-split-"));
  try {
    const verified = resolve(temporary, "mesh");
    await verifyAndExtract({
      archive, checksum, outputDir: verified, sourceUrl, version: meshTag,
      flavor: target.endsWith("apple-darwin") ? "metal" : "cpu",
    });
    const productPath = resolve(verified, "product-manifest.json");
    const product = validateProductManifest(JSON.parse(readFileSync(productPath, "utf8")));
    const imports = object(JSON.parse(readFileSync(resolve(verified, "host-imports.json"), "utf8")), "host import report");
    if (imports.binary_sha256 !== product.host.sha256
      || !Array.isArray(imports.rejected_imports) || imports.rejected_imports.length !== 0) {
      throw new Error("host import report does not attest the verified host");
    }
    if (product.host.required_skippy_abi !== catalog.abi || product.runtime.release_version !== catalog.release) {
      throw new Error("Skippy catalog release or ABI does not match the verified MeshLLM host product");
    }

    const runtimeRoot = await extractRuntime(input.runtimeArchive ?? downloadRuntime(entry, temporary), entry, temporary);
    const runtimeSha = sha256Tree(runtimeRoot);
    const manifest = resolve(runtimeRoot, "manifest.json");
    const runtimeManifestSha = await sha256File(manifest);
    const runtimePath = `native-runtimes/${entry.id}`;
    if (input.keepBundled) {
      if (product.runtime.id !== entry.id || product.runtime.sha256 !== runtimeSha) {
        throw new Error("bundled runtime differs from the catalog runtime");
      }
    } else {
      rmSync(resolve(verified, product.runtime.path), { recursive: true });
      product.backend = productBackendForFlavor(flavor);
      product.runtime = {
        id: entry.id, path: runtimePath, sha256: runtimeSha, manifest_sha256: runtimeManifestSha,
        release_version: catalog.release, skippy_abi: catalog.abi,
      };
      validateProductManifest(product);
      writeFileSync(productPath, `${JSON.stringify(product, null, 2)}\n`);
    }
    validateRuntimeIdentity(JSON.parse(readFileSync(manifest, "utf8")), product);
    await verifyDeclaredRuntimeFiles(runtimeRoot);
    const runtimeMinGlibc = validateRuntimeMinGlibc(runtimeRoot);
    if (!input.keepBundled) renameSync(runtimeRoot, resolve(verified, runtimePath));
    const upstreamProvenance = {
      archive: hostName,
      flavor,
      host_sha256: product.host.sha256,
      runtime_id: entry.id,
      runtime_min_glibc: runtimeMinGlibc,
      runtime_sha256: runtimeSha,
      runtime_archive_sha256: entry.sha256,
      runtime_source_url: entry.url,
      sha256: hostArchiveSha,
      source_url: sourceUrl,
      version: meshTag,
    };
    writeFileSync(resolve(verified, "upstream-provenance.json"), `${JSON.stringify(upstreamProvenance, null, 2)}\n`);
    cpSync(verified, output, { recursive: true, force: false, errorOnExist: true });
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

function args(argv: string[]): Record<string, string | undefined> {
  const parsed: Record<string, string> = {};
  for (let index = 0; index < argv.length; index += 2) {
    const [key, value] = argv.slice(index, index + 2);
    if (!key?.startsWith("--") || !value || value.startsWith("--") || Object.hasOwn(parsed, key.slice(2))) {
      throw new Error(`invalid argument near ${key ?? "end of input"}`);
    }
    parsed[key.slice(2)] = value;
  }
  return parsed;
}

async function main(argv: string[]): Promise<void> {
  const [mode, ...raw] = argv;
  const options = args(raw);
  const required = (key: string): string => string(options[key], `--${key}`);
  const inventory = releaseInventory(checkedBytes(required("inventory"), required("inventory-sha256")));
  if (mode === "verify-assets") {
    const archive = required("archive");
    const checksum = required("checksum");
    const digest = await verifyAsset(inventory, archive);
    await verifyAsset(inventory, checksum);
    if (parseChecksum(readFileSync(checksum, "utf8"), basename(archive)) !== digest) {
      throw new Error("archive sidecar disagrees with the verified release inventory");
    }
    return;
  }
  const catalog = readCatalog(checkedBytes(required("catalog"), required("catalog-sha256")), required("skippy-tag"));
  if (mode === "validate") return;
  if (mode !== "compose") throw new Error("expected validate, verify-assets or compose");
  await composeSplitRelease({
    archive: required("archive"), checksum: required("checksum"), output: required("output-dir"),
    inventory, catalog, meshTag: required("mesh-tag"), target: required("target"), flavor: required("flavor"),
    keepBundled: options["keep-bundled"] === "true",
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
