# Product vision and MVP scope

**English** · [Español](MVP-Scope.es.md)

## Vision

**AI-powered community celebrations. One crew. Endless possibilities.**

BooHood helps neighbours run Halloween together. BooHood Event Crew takes the same idea to every celebration of the year, inside [Kiro Crew](https://kiro.dev/docs/crew/). One organiser describes the event in a form, presses **Assemble my Crew**, and six agents prepare the plan: menu, allergen awareness, timeline, volunteers, shopping list, budget and invitation.

## The problem

Planning a shared table for a building or a street is real work: a menu for 30 people, a fixed budget, a timeline, who brings what, and the allergies someone mentioned in the group chat. It usually lands on one person, in a spreadsheet, the night before.

## Who it is for

| Persona | Need |
| --- | --- |
| Organiser (a neighbour who volunteers) | A complete, realistic plan in minutes, within budget |
| Neighbours with declared allergies | Their allergens taken seriously, with honest labels and no false promises |
| Community admin of a BooHood village | The same tools for every season, not only Halloween |

## MVP scope (v0.1)

| In scope | Status |
| --- | --- |
| Native Kiro Crew app: `app.json`, six agents, three skills, one dashboard page | Done |
| Form: theme, name, guests, budget, duration, vegetarian options, declared allergens | Done |
| Crew orchestration with live agent cards (Ready, Waiting, Running, Completed, Failed, Cancelled, Requires review) | Done |
| Deterministic Magic Shield over the 14 EU allergens; AI can only raise a warning | Done |
| Local portions, consolidated shopping list and budget estimate | Done |
| Markdown and JSON export | Done |
| Eight seasonal themes | Done |

## Out of scope (on purpose)

- Certifying food as safe. Magic Shield gives dietary awareness, never certification.
- Real neighbour data: no names, addresses or health records. Demo data is synthetic.
- Payments, ordering groceries, or sending invitations for the user.
- Changing or depending on the BooHood production app.

## Success measures

- A full Christmas plan from the real agents in a few minutes (validated: run 4, all agents completed, 118.55 EUR of 250).
- Every declared conflict survives the AI review (property test P5).
- No screen or export calls a dish safe (R3.6, `make test-copy`).

## Next

Publish to the Crew App Registry, save plans to app storage, and share a plan back to a BooHood community.
