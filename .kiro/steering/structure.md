---
inclusion: always
---
# Structure

Keep Kiro requirements, design and tasks in `.kiro/specs/`. The Crew app stays at the repository root, as the manifest requires: `app.json`, `agents/`, `skills/`, `ui/` (source in `ui/src`, tests in `ui/tests`, committed bundle `ui/dist/index.mjs`) and `assets/` (icon and the manifest screenshots). Repository tooling lives in `scripts/` (validators, version sync, changelog, hooks, and `scripts/media` for the video, deck and images). Run tasks through the root `Makefile`.

Project documents follow the same numbered folders as BooHood (`yoplait/boohood`):

| Folder | Content |
| --- | --- |
| `01-product/` | `MVP-Scope` |
| `02-architecture/` | `README`, `architecture.svg` / `.png`, `themes.example.json` |
| `03-design/` | `Design-System`, `logo/`, `UI-Mockups/` (real screenshots) |
| `04-development/` | `KIRO-PROMPT.md`, `Kiro-Workflow` |
| `05-hackathon/` | `Requirements`, `Devpost-Submission`, `Project-Story.md`, `Demo-Script`, `video/`, `presentation/` |
| `06-marketing/` | `README`, `Launch-Plan`, `Social-Posts`, `Press-Kit`, `images/` (Crew only) |

The technical reference and the progress log live in `docs/`. Update the progress log when a task is verified.

Public documentation is bilingual. English (`*.md`) is canonical because the hackathon requires English. Spanish lives in a sibling `*.es.md` with the same content, and each file links to the other at the top. Specs, steering, `AGENTS.md`, `CHANGELOG.md`, `04-development/KIRO-PROMPT.md`, `05-hackathon/Project-Story.md` and code stay in English only. `scripts/check-docs.mjs` checks links and language pairs (`make test-docs`).
