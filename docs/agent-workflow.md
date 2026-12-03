# Agent workflow

[Español](agent-workflow.es.md)

## From the app page

1. **Validate.** The form is parsed with `EventRequestSchema`. Invalid input stops here and no agent runs.
2. **Recipe Witch.** Receives the brief and returns a Markdown table plus a JSON block of recipes. The page validates it with `RecipeWitchOutputSchema`. Invalid or missing JSON → card `Requires review`, synthetic catalog used.
3. **Portions.** Local: each dish serves its share of the guests for its course, plus 10%.
4. **Magic Shield.** Local rules produce a verdict per dish. The agent then reviews the menu with those verdicts and may return `{"reviews": [...]}`. `applyAiReview` keeps the more severe status. Card `Requires review` when any dish is flagged.
5. **In parallel:** Event Ghost (timeline and roles), Shopping Goblin (gets the locally consolidated list and estimate) and Seasonal Designer (invitation).
6. **Coordinator card.** `Completed` if every agent completed, `Requires review` if any needs review or failed, `Failed` if all failed, `Cancelled` on cancel.
7. **Export.** Markdown and JSON, both with the disclaimer.

```mermaid
sequenceDiagram
  participant P as App page
  participant W as Recipe Witch
  participant MS as Magic Shield
  participant G as Event Ghost
  participant SG as Shopping Goblin
  participant D as Seasonal Designer
  P->>W: brief
  W-->>P: menu JSON
  P->>P: portions + deterministic verdicts
  P->>MS: menu + verdicts
  MS-->>P: reviews (raise-only)
  par
    P->>G: brief + menu
    P->>SG: brief + consolidated list
    P->>D: brief + theme
  end
  P->>P: EventPlan, export
```

## Tools and approvals

The five worker agents declare `"tools": []` and carry their rules in the prompt, so they answer without tool calls. Crew asks the owner to approve tool calls, and an app page cannot answer that prompt. If a session still waits on an approval for more than 20 seconds, its card shows `Requires review` with the session name and the plan continues with the local rules. Only the Event Coordinator keeps `@kirocrew-core`, because it delegates with spawn from a normal chat where the owner can approve.

## From a Crew chat

Choose the `boohood-event-coordinator` agent in a Crew chat and describe the event. It delegates to the same agents with the `@kirocrew-core` spawn tool and returns one Markdown plan. In this path the Magic Shield agent applies the `magic-shield-rules` skill; the deterministic matcher runs only on the app page.
