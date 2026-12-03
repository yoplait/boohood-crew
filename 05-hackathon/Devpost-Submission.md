# Devpost submission: BooHood Event Crew

**English** · [Español](Devpost-Submission.es.md)

How it is submitted: this is not a separate Devpost entry. It is part of the BooHood submission (category **Costume Contest**), which selects the **Best Kiro Crew App** bonus prize and gives this repository's URL with this text as the Crew app write-up. Both repositories belong to the same GitHub account (`yoplait`), as the rules require.

## Links

- Repository (MIT): https://github.com/yoplait/boohood-crew
- BooHood app: https://boohood.app · repo https://github.com/yoplait/boohood
- Demo video (real run in Kiro Crew): https://youtu.be/snnYt58QiwQ
- BooHood demo video: https://youtu.be/dyiEdwDXEoA

## Tagline

AI-powered community celebrations. One crew. Endless possibilities.

## Inspiration

BooHood helps neighbours run Halloween together: private communities, QR invitations, shared recipes and clear allergen labels. Neighbours asked for the same help at Christmas, Easter and every birthday on the street. Planning a shared table is real work: a menu for 30 people, a budget, a timeline, volunteers, and the allergies someone mentioned in the group chat. That is a job for a crew.

## What it does

BooHood Event Crew is a native Kiro Crew app. You fill one form (theme, guests, budget, duration, vegetarian options, declared allergens) and press **Assemble my Crew**. Six Crew agents work on it:

- **Recipe Witch** proposes a seasonal menu as structured JSON.
- **Magic Shield** reviews each dish against the declared allergens.
- **Event Ghost** writes the timeline, volunteer roles and decorations.
- **Shopping Goblin** groups the shopping list and checks the budget.
- **Seasonal Designer** writes the invitation.
- **Event Coordinator** runs the same crew from a normal Crew chat.

Each agent card shows Ready, Waiting, Running, Completed, Failed, Cancelled or Requires review. The plan exports to Markdown and JSON. Eight themes: BooHood, HollyHood, BunnyHood, FiestaHood, LoveHood, CarnivalHood, HarvestHood and PartyHood.

## Safety by design

Allergen statuses (DECLARED_CONFLICT, POSSIBLE_CONFLICT, INFORMATION_MISSING, NO_DECLARED_CONFLICT) come from deterministic whole-word rules over the 14 EU allergens. The Magic Shield agent can only raise a status, never lower it, so a declared conflict always survives. Portions, the shopping list and the budget are computed locally. Agent replies are validated with Zod; invalid output falls back to a synthetic catalog and is shown as Requires review. Every screen and export carries the disclaimer: "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified."

## How we built it

- Kiro Crew 0.14.1, installed from the signed macOS DMG and the `cli.sh` wheel.
- `app.json` with six agents, three skills and one dashboard page, following the manifest reference. Permissions: only `/api/chat` and `/api/chat/slots`.
- React page built with Vite in library mode, using `@kirocrew/app-sdk` and `@kirocrew/app-sdk/ui` from the host import map.
- TypeScript domain logic with Zod, tested with Vitest and fast-check properties.
- Built with Kiro: the concept and brief were prepared with ChatGPT, and Kiro installed Crew, read the docs and the host's SDK types, and wrote the app, tests, specs and docs. See PROVENANCE.md.

## Challenges

- An agent that calls a tool waits for an owner approval that an app page cannot give. The workers now answer without tools, and a session that still waits more than 20 seconds is shown as Requires review while the plan continues.
- AI ingredient names rarely match a price table. Prices now match by whole word with a labelled generic fallback.
- A property test caught a rounding bug: 1001 g was shown as 1 kg.

## What we learned

Keep the parts that matter for safety and money deterministic, and let the agents do the creative work around them.

## What's next

Publish to the Crew App Registry, save plans to app storage, and share a plan back to a BooHood community.
