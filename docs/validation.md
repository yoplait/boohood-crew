# Validation

[Español](validation.es.md)

## Automated

| Check | Command | Result |
|---|---|---|
| Unit and property tests | `make test` | 39/39 pass |
| Typecheck and bundle | `make build` | `ui/dist/index.mjs` built |
| Manifest and referenced files | `make validate` | `app.json OK: boohood-event-crew@0.1.0, 6 agents, 3 skills` |
| Docs language pairs and links | `make test-docs` | pass |

Property tests (fast-check):

- P1 Magic Shield is deterministic.
- P2 A "contains" keyword of a declared allergen always gives DECLARED_CONFLICT.
- P3 No declared allergens gives NO_DECLARED_CONFLICT.
- P4 Declaring more allergens never lowers severity.
- P5 An AI review can only raise a status; DECLARED_CONFLICT survives.
- P6 Shopping consolidation preserves grams and millilitres and lists each item once.

## Native runtime

Validated on 3 Dec 2026 against the real Kiro Crew 0.14.1 gateway on macOS (Apple silicon):

1. `kirocrew app install` copied the app to `~/.kiro/crew/apps/boohood-event-crew` with grants `/api/chat` and `/api/chat/slots`.
2. Enabling after trusting only this app registered 6 agents and 3 skills with no errors.
3. The page loaded at `/apps/boohood-event-crew` inside the dashboard.
4. Christmas demo, run 1: the real Recipe Witch returned 6 dishes as valid JSON; Magic Shield flagged 2; Event Ghost, Shopping Goblin and Seasonal Designer completed; the plan rendered with export buttons.
5. Run 2 found two bugs, both fixed: the layout collapsed once the plan appeared, and the Magic Shield agent waited forever on a `skill_search` tool approval.

Screenshots in `assets/screenshots/` are taken from the real dashboard.
