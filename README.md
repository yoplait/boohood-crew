# 👻 BooHood Event Crew

[Español](README.es.md)

[![CI](https://github.com/yoplait/boohood-crew/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/yoplait/boohood-crew/actions/workflows/ci.yml)
[![GitHub Release](https://github.com/yoplait/boohood-crew/actions/workflows/github-release.yml/badge.svg)](https://github.com/yoplait/boohood-crew/actions/workflows/github-release.yml)
[![Latest release](https://img.shields.io/github/v/release/yoplait/boohood-crew)](https://github.com/yoplait/boohood-crew/releases/latest)
[![License: MIT](https://img.shields.io/github/license/yoplait/boohood-crew)](LICENSE)
[![Dependabot](https://img.shields.io/badge/dependabot-enabled-brightgreen?logo=dependabot)](.github/dependabot.yml)
[![Kiro Crew app](https://img.shields.io/badge/Kiro%20Crew-app-7c3aed)](https://kiro.dev/docs/crew/apps/)
[![Kiroween 2026](https://img.shields.io/badge/Kiroween-2026-ff7518)](https://kiroween.devpost.com/)
[![Demo video](https://img.shields.io/badge/demo-YouTube-red?logo=youtube)](https://youtu.be/snnYt58QiwQ)

**AI-powered community celebrations. One crew. Endless possibilities.**

BooHood Event Crew is a native [Kiro Crew](https://kiro.dev/docs/crew/) app. You describe a neighbourhood celebration, press **Assemble my Crew**, and six Crew agents plan it: the menu, allergen warnings, a timeline, volunteer roles, a shopping list that fits the budget and an invitation. It extends [BooHood](https://boohood.app), our Kiroween 2026 Costume Contest entry, to every season.

> BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.

![The app inside the Kiro Crew dashboard](assets/screenshots/01-form.png)

![Magic Shield results from a real run](assets/screenshots/04-magic-shield.png)

## The crew

| Agent | Crew agent name | Job |
|---|---|---|
| 🧭 Event Coordinator | `boohood-event-coordinator` | Runs the crew from a normal Crew chat and assembles the plan (delegates with `@kirocrew-core`) |
| 🧙 Recipe Witch | `boohood-recipe-witch` | Proposes a seasonal menu as structured JSON |
| 🛡️ Magic Shield | `boohood-magic-shield` | Reviews each dish against the declared allergens |
| 👻 Event Ghost | `boohood-event-ghost` | Timeline, volunteer roles, decorations |
| 🛒 Shopping Goblin | `boohood-shopping-goblin` | Groups the shopping list and checks the budget |
| 🎨 Seasonal Designer | `boohood-seasonal-designer` | Invitation and visual direction |

Each agent card shows Ready, Waiting, Running, Completed, Failed, Cancelled or Requires review, always as text plus an icon.

## How it works

```mermaid
flowchart LR
  U[Organiser] -->|Assemble my Crew| P[App page]
  P -->|Zod-validated request| W[Recipe Witch]
  W -->|menu JSON| S[Deterministic Magic Shield]
  S --> M[Magic Shield agent<br/>can only raise a warning]
  M --> G[Event Ghost]
  M --> SG[Shopping Goblin]
  M --> D[Seasonal Designer]
  S --> L[Local portions, shopping list, budget]
  G & SG & D & L --> PLAN[Plan]
  PLAN --> X[Export Markdown / JSON]
```

The page runs each agent in its own Crew chat session (`POST /api/chat/slots` with the agent, then `POST /api/chat`), the same public surface the built-in Design Critique app uses. The app asks only for the `/api/chat` and `/api/chat/slots` permissions.

Anything that affects safety or money is plain TypeScript, not model output:

- **Magic Shield** matches the 14 EU allergens with whole-word rules: DECLARED_CONFLICT > POSSIBLE_CONFLICT > INFORMATION_MISSING > NO_DECLARED_CONFLICT. The AI review can keep or raise a status, never lower it, so a declared conflict always survives.
- **Portions** split the guests across dishes of the same course, plus 10%.
- **Shopping list** merges ingredients and converts g/kg and ml/l. The budget uses synthetic reference prices, labelled as estimates.

If an agent fails or returns invalid JSON, its card says so and the plan continues: the menu falls back to a synthetic catalog and the allergen verdicts come from the local rules.

## Seasonal themes

| Theme | Brand |
|---|---|
| halloween | 🎃 BooHood |
| christmas | 🎄 HollyHood |
| easter | 🐰 BunnyHood |
| summer | ☀️ FiestaHood |
| valentines | 💌 LoveHood |
| carnival | 🎭 CarnivalHood |
| harvest | 🌾 HarvestHood |
| birthday | 🎂 PartyHood |

## Install

You need Kiro Crew 0.14 or later ([installation](https://kiro.dev/docs/crew/installation/)) with a running gateway and a signed-in Kiro account.

Tested on 3 Dec 2026 on Kiro Crew 0.14.1 (macOS), installing from this public URL exactly as below:

```bash
# 1. Install from GitHub (no build step: ui/dist/index.mjs is committed)
kirocrew app install https://github.com/yoplait/boohood-crew.git

# 2. Trust this app only. Crew blocks third-party apps until you do,
#    and `app enable` fails with "third-party app execution is disabled".
#    If you already trust other apps, add "boohood-event-crew" to your existing list instead.
kirocrew config set agent.apps_trusted --value-base64="$(printf '["boohood-event-crew"]' | base64)"

# 3. Enable: registers 6 agents and 3 skills
kirocrew app enable boohood-event-crew
```

Instead of steps 2 and 3, you can enable the app from the dashboard (Apps → Library) and approve **BooHood Event Crew** in the trust prompt.

### Try it (about 2 minutes)

1. Open the dashboard: `kirocrew token` prints the link.
2. Choose **BooHood Event Crew** in the sidebar.
3. Press **🎄 Christmas demo** (synthetic data: 30 guests, 250 EUR, gluten and tree nuts declared), then **👻 Assemble my Crew**.
4. Watch the six agent cards change state. In our recorded run the crew finished in 97 seconds. Then scroll to the Magic Shield table, the shopping list and the full plan, and export it to Markdown or JSON.

No login, API key or extra configuration is needed beyond a signed-in Kiro Crew. All data is synthetic.

More detail: [docs/installation.md](docs/installation.md).

## Develop

```bash
make setup      # npm ci in ui/
make check      # typecheck, build ui/dist/index.mjs, tests, manifest validation
make update     # push local changes into the installed app
```

`ui/dist/index.mjs` is committed because Crew serves it as is. CI rebuilds it and fails if it differs.

Tests: 39 Vitest tests, including fast-check properties for determinism, monotonic severity, raise-only AI merge and quantity-preserving consolidation. See [docs/validation.md](docs/validation.md).

## Project folders

| Folder | Content |
|---|---|
| [01-product](01-product/MVP-Scope.md) | Vision, personas, MVP scope |
| [02-architecture](02-architecture/README.md) | Architecture, diagram, run sequence, decisions |
| [03-design](03-design/Design-System.md) | Design system, statuses, themes, palette |
| [04-development](04-development/Kiro-Workflow.md) | How it was built with Kiro: specs, steering, hooks, tests |
| [05-hackathon](05-hackathon/Requirements.md) | Kiroween requirements, Devpost text, demo script, video, slide deck |
| [06-marketing](06-marketing/README.md) | Positioning, launch plan, social posts, press kit, images |

## Docs

- [Architecture](docs/architecture.md)
- [Agent workflow](docs/agent-workflow.md)
- [Installation](docs/installation.md)
- [Validation](docs/validation.md)
- [Progress](docs/progress.md)
- [Releases](RELEASING.md) and [changelog](CHANGELOG.md)
- [Provenance](PROVENANCE.md)
- [Devpost submission](05-hackathon/Devpost-Submission.md)
- Kiro spec: [requirements](.kiro/specs/event-crew/requirements.md), [design](.kiro/specs/event-crew/design.md), [tasks](.kiro/specs/event-crew/tasks.md)

## Related

- BooHood app: https://boohood.app · repo https://github.com/yoplait/boohood
- Demo video (real run in Kiro Crew): https://youtu.be/snnYt58QiwQ · file: [05-hackathon/video/BooHood-Event-Crew-demo.mp4](05-hackathon/video/BooHood-Event-Crew-demo.mp4)
- BooHood demo video: https://youtu.be/dyiEdwDXEoA

## License

[MIT](LICENSE). Demo data is synthetic.
