# Hackathon requirements

**English** · [Español](Requirements.es.md)

BooHood Event Crew is the Kiro Crew app for the **Best Kiro Crew App** bonus prize of Kiroween 2026. It is not a separate entry: the BooHood submission (category **Costume Contest**) links this repository and its write-up, from the same GitHub account.

## How the entry meets the brief

| Requirement | How | Evidence |
| --- | --- | --- |
| A native Kiro Crew app | `app.json` with six agents, three skills and one dashboard page, documented manifest fields only | `make validate`; installed and enabled on Kiro Crew 0.14.1 ([docs/validation.md](../docs/validation.md)) |
| Uses the crew, not one agent | Recipe Witch, then Magic Shield, then Event Ghost, Shopping Goblin and Seasonal Designer in parallel; Event Coordinator for the chat path | Live agent cards in the demo video and screenshots |
| Real, useful job | Plans a neighbourhood celebration end to end: menu, allergens, timeline, volunteers, shopping, budget, invitation | Christmas demo run 4: all agents completed, 118.55 EUR of 250, 33 shopping items |
| Built with Kiro | Specs, steering, hooks, property tests, real runtime checks | [04-development/Kiro-Workflow.md](../04-development/Kiro-Workflow.md), [PROVENANCE.md](../PROVENANCE.md) |
| Open source | MIT licence, public repository | [LICENSE](../LICENSE) |
| Demo video | Real use in the local dashboard, narrated, under 3 minutes | `05-hackathon/video/` and [Demo-Script.md](Demo-Script.md) |
| Responsible AI | Deterministic allergen rules, AI can only raise a warning, disclaimer everywhere, synthetic data | R3 in [.kiro/specs/event-crew/requirements.md](../.kiro/specs/event-crew/requirements.md) |

## Submission material

| Item | Where |
| --- | --- |
| Devpost text (EN/ES; paste the English one) | [Devpost-Submission.md](Devpost-Submission.md) |
| Demo script | [Demo-Script.md](Demo-Script.md) |
| Demo video | https://youtu.be/snnYt58QiwQ (file: `05-hackathon/video/BooHood-Event-Crew-demo.mp4`) |
| Slide deck (EN/ES, PPTX and PDF) | `05-hackathon/presentation/` |
| Marketing kit | [06-marketing](../06-marketing/README.md) |
