# CI timing history

1083 recorded attempts. 5879 separate job cohorts. 64 cohorts have a regression signal.

Signals require at least 5 known samples in each window and a 20% median increase. Queue and execution are evaluated separately. These are observations across different commits, not proof of a cause.

Runner provider and backend dimensions come from labels and job names. Unknown values remain null in JSON. Provider cohorts are never combined. No routing or provider settings are changed.

## Regression signals

| Repository / job | Provider | Metric | Baseline median | Recent median | Change | Samples |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Mesh-LLM/mesh-llm / Linux / Linux product smoke / CUDA inference smoke / Skippy Inference Smoke Tests | self-hosted | execution | 117s | 192s | 63.7% | 6 / 6 |
| Mesh-LLM/mesh-llm / Linux / Rust tests / Select Rust test runner | github-hosted | execution | 7s | 8s | 23.1% | 8 / 8 |
| Mesh-LLM/mesh-llm / Quality / Quality / Rust Clippy (batch-1) | github-hosted | queue | 2s | 3s | 50.0% | 5 / 5 |
| Mesh-LLM/mesh-packaging / Verify upstream Node SDK addon Linux ARM64 | github-hosted | execution | 9s | 14s | 55.6% | 5 / 5 |
| Mesh-LLM/mesh-llm / Plan Windows | github-hosted | execution | 12s | 26s | 116.7% | 7 / 7 |
| Mesh-LLM/mesh-packaging / Verify upstream mesh-llm- release -x86_64-unknown-linux-gnu.tar.gz | github-hosted | execution | 19s | 23s | 21.1% | 5 / 5 |
| Mesh-LLM/mesh-llm / Quality / CI / Quality | github-hosted | execution | 10s | 15s | 50.0% | 7 / 7 |
| Mesh-LLM/mesh-llm / macOS / Swift SDK input / Swift target (aarch64-apple-ios) | github-hosted | execution | 494s | 1328s | 168.8% | 6 / 6 |
| Mesh-LLM/mesh-packaging / Verify Homebrew formula from upstream macOS archive | github-hosted | execution | 64s | 92s | 43.8% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage public cuda12 / public cuda12 arm64 | github-hosted | queue | 4s | 5s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-packaging / Verify upstream mesh-llm- release -x86_64-unknown-linux-gnu-vulkan.tar.gz | github-hosted | execution | 27s | 39s | 44.4% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage public vulkan / public vulkan arm64 | github-hosted | execution | 160s | 213s | 33.1% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage public rocm72 / Assemble public rocm72 index | github-hosted | queue | 2s | 3s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage public rocm72 / public rocm72 amd64 | github-hosted | execution | 253s | 341s | 34.8% | 5 / 5 |
| Mesh-LLM/mesh-llm / macOS / macOS checks / Select platform-check runner | github-hosted | execution | 7s | 9s | 21.4% | 6 / 6 |
| Mesh-LLM/mesh-llm / Quality / Quality / Rust Clippy (batch-2) | github-hosted | execution | 338s | 582s | 72.2% | 5 / 5 |
| Mesh-LLM/mesh-llm / macOS / Swift SDK input / Swift target (aarch64-apple-ios-macabi) | github-hosted | queue | 12s | 55s | 358.3% | 6 / 6 |
| Mesh-LLM/mesh-llm / macOS / Swift SDK input / Swift target (aarch64-apple-ios-macabi) | github-hosted | execution | 427s | 1326s | 210.8% | 6 / 6 |
| Mesh-LLM/mesh-llm / macOS / Console artifact / Build immutable console UI | github-hosted | queue | 2s | 3s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-llm / Plan Linux | github-hosted | execution | 14s | 25s | 75.0% | 8 / 8 |
| Mesh-LLM/mesh-llm / Windows / CI / Windows | github-hosted | execution | 8s | 18s | 125.0% | 7 / 7 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted vulkan / self-hosted vulkan arm64 | github-hosted | execution | 160s | 214s | 33.7% | 5 / 5 |
| Mesh-LLM/mesh-packaging / Verify upstream Node SDK addon Windows x64 | github-hosted | execution | 11s | 15s | 36.4% | 5 / 5 |
| Mesh-LLM/mesh-packaging / Verify upstream Node SDK addon Linux x64 | github-hosted | execution | 11s | 16s | 45.5% | 5 / 5 |
| Mesh-LLM/mesh-llm / Linux / Linux product smoke / Model download smoke / HuggingFace download smoke | github-hosted | execution | 140s | 177s | 26.4% | 7 / 7 |
| Mesh-LLM/mesh-llm / macOS / Swift SDK input / Swift target (aarch64-apple-darwin) | github-hosted | execution | 633s | 1083s | 71.1% | 6 / 6 |
| Mesh-LLM/mesh-packaging / Verify upstream mesh-llm- release -aarch64-unknown-linux-gnu.tar.gz | github-hosted | execution | 17s | 21s | 23.5% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda13 / self-hosted cuda13 amd64 | github-hosted | execution | 268s | 345s | 28.7% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted rocm70 / self-hosted rocm70 amd64 | github-hosted | queue | 2s | 3s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Validate public browser / public browser amd64 | github-hosted | queue | 2s | 3s | 25.0% | 10 / 10 |
| Mesh-LLM/mesh-llm-runner-images / Stage public web / Assemble public web index | github-hosted | execution | 23s | 28s | 22.2% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage public cuda13 / public cuda13 amd64 | github-hosted | execution | 269s | 348s | 29.4% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda12 / Assemble self-hosted cuda12 index | github-hosted | execution | 24s | 34s | 44.7% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda12 / self-hosted cuda12 amd64 | github-hosted | execution | 284s | 352s | 23.9% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted vulkan / Assemble self-hosted vulkan index | github-hosted | execution | 26s | 35s | 37.3% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage public vulkan / public vulkan amd64 | github-hosted | queue | 2s | 3s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-packaging / Resolve immutable upstream release and matrices | github-hosted | execution | 8s | 13s | 62.5% | 5 / 5 |
| Mesh-LLM/mesh-llm / Windows / Windows checks / Platform checks (windows-log-store) | github-hosted | queue | 2s | 1467s | 73250.0% | 7 / 7 |
| Mesh-LLM/mesh-llm / Linux / Linux product smoke / Core inference smoke / Skippy Inference Smoke Tests | github-hosted | execution | 165s | 248s | 50.3% | 7 / 7 |
| Mesh-LLM/mesh-llm / Windows / Windows products / Windows product (cuda) | github-hosted | execution | 129s | 165s | 27.9% | 7 / 7 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda13 / Assemble self-hosted cuda13 index | github-hosted | execution | 30s | 39s | 28.3% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted vulkan / Assemble self-hosted vulkan index | github-hosted | execution | 25s | 35s | 40.0% | 5 / 5 |
| Mesh-LLM/mesh-llm / Windows / Windows products / Windows product (rocm) | github-hosted | execution | 59s | 76s | 28.8% | 7 / 7 |
| Mesh-LLM/mesh-llm-runner-images / Stage public cpu / public cpu amd64 | github-hosted | execution | 241s | 345s | 43.2% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Validate public ui / public ui amd64 | github-hosted | execution | 23s | 29s | 23.9% | 10 / 10 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cpu / self-hosted cpu amd64 | github-hosted | execution | 229s | 345s | 50.7% | 5 / 5 |
| Mesh-LLM/mesh-llm / Quality / Quality / Rust Clippy (batch-0) | github-hosted | execution | 282s | 431s | 52.8% | 5 / 5 |
| Mesh-LLM/mesh-llm / macOS / Metal product smoke / Metal model-load smoke / Skippy Inference Smoke Tests (macOS Metal) | github-hosted | execution | 171s | 251s | 46.9% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage public cuda12 / public cuda12 arm64 | github-hosted | execution | 179s | 219s | 22.3% | 5 / 5 |
| Mesh-LLM/mesh-llm / Main / Windows | github-hosted | execution | 3s | 4s | 33.3% | 7 / 7 |
| Mesh-LLM/mesh-llm-runner-images / Stage public cpu / public cpu arm64 | github-hosted | execution | 166s | 215s | 29.5% | 5 / 5 |
| Mesh-LLM/mesh-llm / Linux / Kotlin SDK input / Select protected native SDK runner | github-hosted | execution | 7s | 9s | 28.6% | 8 / 8 |
| Mesh-LLM/mesh-llm / macOS / Swift SDK input / Swift target (aarch64-apple-ios-sim) | github-hosted | execution | 160s | 1436s | 800.0% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage public ui / Assemble public ui index | github-hosted | queue | 2s | 3s | 50.0% | 5 / 5 |
| Mesh-LLM/mesh-llm / Windows / Neutral Windows host / Windows host (amd64) | github-hosted | execution | 954s | 1336s | 40.0% | 7 / 7 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda12 / self-hosted cuda12 arm64 | github-hosted | execution | 179s | 223s | 24.6% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage public vulkan / Assemble public vulkan index | github-hosted | execution | 24s | 31s | 27.1% | 6 / 6 |
| Mesh-LLM/mesh-llm / Linux / Rust tests / Rust tests (batch-1) | github-hosted | execution | 994s | 1328s | 33.6% | 7 / 7 |
| Mesh-LLM/mesh-llm / macOS / CI / macOS | github-hosted | execution | 9s | 16s | 88.2% | 6 / 6 |
| Mesh-LLM/mesh-llm-runner-images / Stage self-hosted cuda13 / Assemble self-hosted cuda13 index | github-hosted | execution | 26s | 34s | 30.8% | 5 / 5 |
| Mesh-LLM/mesh-llm / Plan quality | github-hosted | execution | 13s | 24s | 80.8% | 8 / 8 |
| Mesh-LLM/mesh-llm-runner-images / Retain complete verified cohort | github-hosted | execution | 8s | 12s | 50.0% | 5 / 5 |
| Mesh-LLM/mesh-llm-runner-images / Stage public ui / public ui amd64 | github-hosted | queue | 2s | 3s | 50.0% | 5 / 5 |
| Mesh-LLM/mesh-llm / macOS / Neutral macOS host / Select macOS host runner | github-hosted | queue | 2s | 3s | 25.0% | 6 / 6 |
| Mesh-LLM/mesh-llm / macOS / Neutral macOS host / Select macOS host runner | github-hosted | execution | 7s | 9s | 38.5% | 6 / 6 |
| Mesh-LLM/mesh-packaging / Verify upstream Node SDK addon macOS ARM64 | github-hosted | execution | 9s | 14s | 55.6% | 5 / 5 |

## Recent attempts

| Repository / workflow | Attempt | Result | Attempt elapsed | Job execution sum | Rerun delay | Observed run artifact bytes |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Mesh-LLM/mesh-llm / PR · Windows | [45910740620/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45910740620/attempts/2) | startup_failure | unknown | unknown | 172597s | 0 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [46353807078/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/46353807078/attempts/1) | success | 616s | 5989s | unknown | 1298364 |
| Mesh-LLM/mesh-llm / Release | [47036443881/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47036443881/attempts/1) | failure | 3461s | 20709s | unknown | 824163750 |
| Mesh-LLM/mesh-llm / Release | [47184549631/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47184549631/attempts/1) | cancelled | 7337s | 28703s | unknown | 1915081177 |
| Mesh-LLM/mesh-llm / Release | [47184549631/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47184549631/attempts/2) | success | 6753s | 6745s | 1700s | 1915081177 |
| Mesh-LLM/mesh-llm / Release | [47430924303/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47430924303/attempts/1) | cancelled | 7315s | 28087s | unknown | 1933208796 |
| Mesh-LLM/mesh-llm / Release | [47430924303/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47430924303/attempts/2) | success | 4665s | 4658s | 65s | 1933208796 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [47474857294/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47474857294/attempts/1) | failure | 50s | 48s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging · v0.81.0-rc.2 | [47474875466/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47474875466/attempts/1) | failure | 176s | 803s | unknown | 309671336 |
| Mesh-LLM/mesh-packaging / Packaging · v0.81.0-rc.2 | [47475246244/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475246244/attempts/1) | failure | 186s | 1126s | unknown | 8369584093 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [47475247105/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475247105/attempts/1) | success | 142s | 139s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging · v0.81.0-rc.2 | [47475948847/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475948847/attempts/1) | failure | 666s | 3303s | unknown | 8495301922 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [47475948922/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475948922/attempts/1) | success | 128s | 126s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [47480018729/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47480018729/attempts/1) | success | 158s | 156s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging · v0.81.0-rc.2 | [47480034922/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47480034922/attempts/1) | success | 1190s | 5346s | unknown | 17289945056 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [47486375792/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47486375792/attempts/1) | success | 142s | 140s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging · v0.81.0-rc.2 | [47486394626/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47486394626/attempts/1) | success | 1227s | 5056s | unknown | 17289932630 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [44289642109/2](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/44289642109/attempts/2) | success | 134s | 130s | 1472402s | 0 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [47749941367/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/47749941367/attempts/1) | success | 950s | 8153s | unknown | 1371234 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [48461781253/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/48461781253/attempts/1) | success | 136s | 133s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [48472918842/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/48472918842/attempts/1) | success | 144s | 141s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging Precheck | [48473884535/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/48473884535/attempts/1) | success | 134s | 131s | unknown | 0 |
| Mesh-LLM/mesh-packaging / Packaging · mesh-48476917841-1 | [48476970914/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/48476970914/attempts/1) | success | 1300s | 5203s | unknown | 17289940209 |
| Mesh-LLM/mesh-llm / Release | [48517023788/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/48517023788/attempts/1) | cancelled | 3618s | 25396s | unknown | 1943531098 |
| Mesh-LLM/mesh-llm / Release | [48517023788/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/48517023788/attempts/2) | success | 8184s | 8172s | 44361s | 1943531098 |
| Mesh-LLM/mesh-packaging / Packaging · mesh-48517023788-2 | [48685137478/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/48685137478/attempts/1) | success | 1547s | 6464s | unknown | 17306234882 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [49213466725/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/49213466725/attempts/1) | success | 794s | 6181s | unknown | 1371480 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [50728485922/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/50728485922/attempts/1) | success | 715s | 6105s | unknown | 1370815 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [51449179665/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/51449179665/attempts/1) | success | 211s | 2703s | unknown | 927444 |
| Mesh-LLM/mesh-llm-runner-images / Build and Push Runner Images | [51452927336/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/51452927336/attempts/1) | success | 636s | 8244s | unknown | 1370046 |

Job execution sums include overlapping jobs and are not wall-clock durations. Artifact bytes preserve unique IDs ever observed for the whole run, including artifacts no longer listed by GitHub, and must not be summed across rerun attempts. Reused successful jobs are excluded from rerun execution. Attempt elapsed includes queueing and gaps between jobs.

## Recent failures and cancellations

- [Mesh-LLM/mesh-llm 45976027647/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45976027647/attempts/1): failure.
- [Mesh-LLM/mesh-llm 45976027732/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45976027732/attempts/1): failure.
- [Mesh-LLM/mesh-llm 45976028036/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45976028036/attempts/1): failure.
- [Mesh-LLM/mesh-llm 45976028188/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45976028188/attempts/1): failure.
- [Mesh-LLM/mesh-llm 45976434095/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45976434095/attempts/1): failure.
- [Mesh-LLM/mesh-llm 45982926910/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45982926910/attempts/1): cancelled.
- [Mesh-LLM/mesh-llm-runner-images 45987682798/1](https://github.com/Mesh-LLM/mesh-llm-runner-images/actions/runs/45987682798/attempts/1): cancelled.
- [Mesh-LLM/mesh-llm 46000113776/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46000113776/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46000113845/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46000113845/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46000113881/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46000113881/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46000114402/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46000114402/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46000466483/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46000466483/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46046341332/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46046341332/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46046341424/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46046341424/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46046341505/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46046341505/attempts/1): action_required.
- [Mesh-LLM/mesh-llm 46046341621/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46046341621/attempts/1): failure.
- [Mesh-LLM/mesh-llm 46087189180/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46087189180/attempts/1): failure.
  - Windows / Windows products / Select Windows product runner: Select provider for the Windows product role.
  - Windows / CI / Windows: Enforce Windows result.
  - PR / Windows: Enforce Windows result.
- [Mesh-LLM/mesh-llm 46087189200/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46087189200/attempts/1): cancelled.
- [Mesh-LLM/mesh-llm 46087189343/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/46087189343/attempts/1): failure.
  - Linux / Native Linux cpu runtime / Select Linux native runner: Select provider for the native runtime role.
  - Linux / Neutral Linux host / Select Linux host runner: Select provider for the host role.
  - Linux / Static ABI / Select protected static ABI runner: Select provider for the static ABI role.
  - Linux / Native Linux cuda runtime / Select Linux native runner: Select provider for the native runtime role.
  - Linux / Native Linux rocm runtime / Select Linux native runner: Select provider for the native runtime role.
  - Linux / Native Linux vulkan runtime / Select Linux native runner: Select provider for the native runtime role.
  - Linux / CI / Linux: Enforce Linux result.
  - PR / Linux: Enforce Linux result.
- [Mesh-LLM/mesh-llm 45910740460/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45910740460/attempts/2): startup_failure.
- [Mesh-LLM/mesh-llm 45910740703/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45910740703/attempts/2): startup_failure.
- [Mesh-LLM/mesh-llm 45910740620/2](https://github.com/Mesh-LLM/mesh-llm/actions/runs/45910740620/attempts/2): startup_failure.
- [Mesh-LLM/mesh-llm 47036443881/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47036443881/attempts/1): failure.
  - Swift SDK: Run scripts/prepare-swift-package-release.sh "$RELEASE_TAG".
  - Build and package Windows ARM64: Unpack the archive that will be published.
  - Build and package Windows x86_64: Unpack the archive that will be published.
- [Mesh-LLM/mesh-llm 47184549631/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47184549631/attempts/1): cancelled.
- [Mesh-LLM/mesh-llm 47430924303/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/47430924303/attempts/1): cancelled.
- [Mesh-LLM/mesh-packaging 47474857294/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47474857294/attempts/1): failure.
  - validate: Run TypeScript tests.
- [Mesh-LLM/mesh-packaging 47474875466/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47474875466/attempts/1): failure.
  - Verify Homebrew formula from upstream macOS archive: Download, verify, and render formula.
  - Verify upstream mesh-llm-v0.81.0-rc.2-aarch64-unknown-linux-gnu-cuda-12.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-aarch64-unknown-linux-gnu.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu-cuda-13.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu-cuda-12.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu-vulkan.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu-rocm.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Verify upstream mesh-llm-v0.81.0-rc.2-aarch64-unknown-linux-gnu-cuda-13.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Packaging readiness manifest: Enforce packaging readiness.
- [Mesh-LLM/mesh-packaging 47475246244/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475246244/attempts/1): failure.
  - Verify upstream mesh-llm-v0.81.0-rc.2-x86_64-unknown-linux-gnu-vulkan.tar.gz: Compose verified MeshLLM host and Skippy runtime.
  - Packaging readiness manifest: Enforce packaging readiness.
- [Mesh-LLM/mesh-packaging 47475948847/1](https://github.com/Mesh-LLM/mesh-packaging/actions/runs/47475948847/attempts/1): failure.
  - Package and image ubuntu-cuda-12.9.2-amd64 / Produce native package: Verify and install package.
  - Package and image ubuntu-cpu-amd64 / Produce native package: Verify and install package.
  - Package and image ubuntu-vulkan-amd64 / Produce native package: Verify and install package.
  - Package and image arch-cpu-amd64 / Produce native package: Verify and install package.
  - Package and image ubuntu-cuda-12.9.2-arm64 / Produce native package: Verify and install package.
  - Package and image ubuntu-cpu-arm64 / Produce native package: Verify and install package.
  - Package and image ubuntu-cuda-13.1.2-amd64 / Produce native package: Verify and install package.
  - Package and image arch-vulkan-amd64 / Produce native package: Verify and install package.
  - Package and image ubuntu-cuda-13.1.2-arm64 / Produce native package: Verify and install package.
  - Package and image ubuntu-rocm-7.0-amd64 / Produce native package: Verify and install package.
  - Package and image arch-cuda-13.3.1-amd64 / Produce native package: Verify and install package.
  - Packaging readiness manifest: Enforce packaging readiness.
- [Mesh-LLM/mesh-llm 48517023788/1](https://github.com/Mesh-LLM/mesh-llm/actions/runs/48517023788/attempts/1): cancelled.

## Optional runner image producer evidence

0 locally imported receipts. These are producer assertions with validated local bindings, not authenticated provenance or runtime re-execution. Missing receipts and null measurements remain unknown.

Wrapper elapsed measures orchestration time; Actions execution timing remains separate. Context content is an enumerated estimate, not transfer bytes. OCI layer totals count descriptor occurrences for one platform, not pull savings. Cached operations or vertices are scoped observations without a denominator, hit rate, or saved-time claim.

| Run / attempt | Family / platform | Role / outcome | Wrapper seconds | Context bytes / files | Layer descriptor bytes | Cache evidence |
| --- | --- | --- | ---: | --- | ---: | --- |
