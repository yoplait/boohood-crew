# Design system

**English** · [Español](Design-System.es.md)

The page lives inside the Kiro Crew dashboard, so it uses the host's components (`@kirocrew/app-sdk/ui`: `PageHeader`, `Card`, `Badge`, `StatCard`, `Btn`, `Input`, `Toggle`, `MarkdownRenderer`) and inherits the dashboard's light or dark theme. BooHood's seasonal identity comes through names, emoji and copy, not through overriding the host's colours.

## Principles

1. **Words and icons, never colour alone.** Every status is a label plus an icon. Badges add colour as a third signal.
2. **Honest about limits.** The disclaimer is the first thing on the page and in every export.
3. **Show the crew working.** Each agent has its own card with its live status.
4. **Calm by default.** No animation under `prefers-reduced-motion: reduce`.

## Agent card statuses

| Status | Icon | Meaning |
| --- | --- | --- |
| Ready | ○ | Not started |
| Waiting | ⏳ | Waiting for an earlier agent |
| Running | ◐ | Working |
| Completed | ✓ | Finished with a valid answer |
| Failed | ✕ | Error; the plan continues |
| Cancelled | ⊘ | Stopped by the organiser |
| Requires review | ! | Answer needs a human look (invalid JSON, tool approval, over budget) |

## Magic Shield labels

| Status | Shown as | Badge |
| --- | --- | --- |
| DECLARED_CONFLICT | ⛔ Declared conflict | danger |
| POSSIBLE_CONFLICT | ⚠️ Possible conflict | warning |
| INFORMATION_MISSING | ❓ Information missing | warning |
| NO_DECLARED_CONFLICT | ○ No declared conflict | neutral |

"No declared conflict" is the strongest thing the app ever says. It never says safe, allergen-free or certified.

## Seasonal themes

| Theme id | Brand | Emoji |
| --- | --- | --- |
| halloween | BooHood | 🎃 |
| christmas | HollyHood | 🎄 |
| easter | BunnyHood | 🐰 |
| summer | FiestaHood | ☀️ |
| valentines | LoveHood | 💌 |
| carnival | CarnivalHood | 🎭 |
| harvest | HarvestHood | 🌾 |
| birthday | PartyHood | 🎂 |

## Marketing palette

The page uses the dashboard theme. Marketing images, the deck and the video use BooHood's night palette so they match the original app:

| Token | Hex | Use |
| --- | --- | --- |
| Night | `#0D0B1A` | Background |
| Card | `#1E1836` | Panels |
| Line | `#3B2F5E` | Borders |
| Ink | `#F4ECFF` | Main text |
| Muted | `#CDBFE6` | Secondary text |
| Pumpkin | `#FFAB52` | Brand accent |
| Cream | `#FFD7A8` | Highlights |
| Violet | `#A98BD6` | Labels |
| Mint / Gold / Coral | `#7EE0C3` / `#FFD166` / `#FF7A7A` | Status accents, always next to words |

## Screens (real dashboard)

| Screen | File |
| --- | --- |
| Form | [UI-Mockups/01-form.png](UI-Mockups/01-form.png) |
| Crew running | [UI-Mockups/02-running.png](UI-Mockups/02-running.png) |
| Crew done | [UI-Mockups/03-crew-done.png](UI-Mockups/03-crew-done.png) |
| Magic Shield table | [UI-Mockups/04-magic-shield.png](UI-Mockups/04-magic-shield.png) |
| Plan and export | [UI-Mockups/05-plan-export.png](UI-Mockups/05-plan-export.png) |

`UI-Mockups/` holds real captures from the dashboard, the same files as `assets/screenshots/` (which the manifest lists). The logo is in [logo/](logo/BooHood-Event-Crew.png), with a 1024 px version, copied from `assets/icon/logo.png`.
