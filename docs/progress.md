# Progress

[Español](progress.es.md)

## 3 Dec 2026: MVP v0.1.0

| Kiro surface | Task | Outcome |
|---|---|---|
| Kiro IDE agent | Install Kiro Crew 0.14.1 (signed DMG and `cli.sh` wheel), sign-in checked with `kirocrew kas whoami` | Gateway on `localhost:5476` |
| Kiro IDE agent | Read the Crew docs and the host's `kirocrew-app-sdk.d.ts`, plus the built-in Design Critique manifest | Chat API chosen as the agent surface |
| Kiro IDE agent | `app.json`, six agents, three skills | Installed and enabled: 6 agents, 3 skills, no errors |
| Kiro IDE agent | Zod schemas, Magic Shield, shopping, themes, orchestration, page | 39/39 tests, bundle built |
| Kiro IDE agent | Christmas demo with real agents (run 1) | Full plan; 6 dishes, 2 flagged |
| Kiro IDE agent | Fixes from run 2: layout collapse, price matching, tool-approval stall | Fixed; run 4 completed with all agents, 118.55 EUR of 250 |
| Kiro specs and steering | `.kiro/specs/event-crew`, `.kiro/steering` | Requirements, design, tasks |

Release `v0.1.0` published by hand (PR #1, CI green).

## 3 Dec 2026: release flow, folders and marketing (v0.1.1)

| Kiro surface | Task | Outcome |
|---|---|---|
| Kiro spec | `.kiro/specs/release-and-marketing` | Requirements R1–R9, design, 13 tasks |
| Kiro IDE agent | Git flow `feature/*` → `dev` → `main`, `VERSION`, `scripts/version.mjs`, changelog, `make bump` / `make release`, Update Changelog and GitHub Release workflows | `dev` branch created; `version.mjs check-tag v0.1.0` fails as expected against `VERSION` 0.1.1 |
| Kiro hooks | `guard-shell`, bilingual docs, safety-critical edit | 15 sample commands: blocks and confirmations behave as expected |
| Kiro IDE agent | Folders `01-product` to `06-marketing` aligned file by file with BooHood, `AGENTS.md`, `structure` and `testing-and-security` steering | `make test-docs`: 42 files, 175 links; `make test-copy`: no safety claims |
| Kiro IDE agent | `make record`: real Christmas demo run in the local dashboard, recorded with Playwright (token in memory only) | Every agent answered within 97 s; 6 dishes, 3 flagged; 133.48 EUR of 250; 27 items. The Magic Shield agent card showed Requires review, so the rule verdicts stood |
| Kiro IDE agent | `make video`: narration, captions, sped-up wait (5x, shown on screen) | `05-hackathon/video/BooHood-Event-Crew-demo.mp4`, 2:54, 1920×1080, H.264 + AAC |
| Kiro IDE agent | `make deck`: 12-slide EN/ES decks and PDFs (Quick Look, reviewed slide by slide) | `05-hackathon/presentation/` |
| Kiro IDE agent | `make images`: social card, square post, story from real captures | `06-marketing/images/` |

Open: open a PR to the Crew App Registry.
