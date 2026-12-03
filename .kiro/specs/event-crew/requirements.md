# Requirements: BooHood Event Crew

BooHood Event Crew is a native Kiro Crew app. A crew of agents plans a neighbourhood celebration for any season. It extends BooHood (https://boohood.app), the Kiroween 2026 Costume Contest entry, and competes for the Best Kiro Crew App bonus prize.

## R1. Native Crew app

- R1.1 WHEN the repository is installed with `kirocrew app install <path>` or `POST /api/apps/install` THEN Crew SHALL accept `app.json` and register six agents and three skills.
- R1.2 The app SHALL follow the documented manifest fields only (`name`, `version`, `displayName`, `description`, `agents`, `skills`, `ui`, `permissions`, `platform`).
- R1.3 The UI SHALL be an ESM bundle at `ui/dist/index.mjs`, committed, with React and `@kirocrew/app-sdk` as externals.
- R1.4 The app SHALL request only `/api/chat` and `/api/chat/slots` and no storage, cron or network permissions.

## R2. Assemble my Crew

- R2.1 The page SHALL offer a form with theme, event name, guests (2–500), budget and currency, duration (1–24 h), vegetarian options and declared allergens.
- R2.2 WHEN the user presses "Assemble my Crew" THEN the app SHALL validate the request with Zod before any agent runs, and reject invalid input with a message.
- R2.3 The app SHALL run the Recipe Witch, then the Magic Shield, then the Event Ghost, Shopping Goblin and Seasonal Designer in parallel, each in its own Crew chat session with its installed agent.
- R2.4 Each agent card SHALL show one of: Ready, Waiting, Running, Completed, Failed, Cancelled, Requires review, as text and icon.
- R2.5 WHEN the user presses Cancel THEN agents not yet finished SHALL be marked Cancelled.
- R2.7 WHEN an agent session waits on a tool approval for more than 20 seconds THEN its card SHALL show Requires review and the plan SHALL continue.
- R2.6 WHEN the Recipe Witch fails or returns no valid menu JSON THEN the app SHALL use the synthetic catalog and say so, and mark the agent Failed or Requires review.

## R3. Magic Shield

- R3.1 Each dish SHALL get exactly one status: DECLARED_CONFLICT, POSSIBLE_CONFLICT, INFORMATION_MISSING or NO_DECLARED_CONFLICT, with that precedence.
- R3.2 Matching SHALL be deterministic: same dish and declared allergens, same verdict.
- R3.3 An AI review SHALL only keep or raise a status. It SHALL never lower one, and a DECLARED_CONFLICT SHALL always remain.
- R3.4 Unknown allergen information, an empty ingredient list or a brand-dependent product SHALL produce INFORMATION_MISSING, never NO_DECLARED_CONFLICT.
- R3.5 Every status SHALL be shown in words next to an icon; colour is never the only signal.
- R3.6 The app SHALL never call a dish "safe", "allergen-free" or "certified".
- R3.7 The page and every export SHALL include, verbatim: "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified."

## R4. Plan, shopping and export

- R4.1 Portions SHALL be computed locally: dishes of the same course split the guests, plus 10%.
- R4.2 The shopping list SHALL merge identical ingredients and convert g/kg and ml/l, preserving total quantities.
- R4.3 The budget check SHALL use synthetic reference prices and say they are estimates.
- R4.4 The user SHALL be able to export the plan to Markdown and JSON.

## R5. Themes

- R5.1 The app SHALL offer halloween (BooHood), christmas (HollyHood), easter (BunnyHood), summer (FiestaHood), valentines (LoveHood), carnival (CarnivalHood), harvest (HarvestHood) and birthday (PartyHood).

## R6. Privacy and safety

- R6.1 Demo and test data SHALL be synthetic. The app SHALL not ask for neighbours' names, addresses or health records.
- R6.2 The repository SHALL contain no secrets or tokens.
- R6.3 Animations SHALL be disabled under `prefers-reduced-motion: reduce`.

## Demo scenario

Christmas Neighbourhood Celebration: 30 guests, 250 EUR, vegetarian options, gluten and tree nuts declared, 4 hours. Alternative: Halloween Street Party, 40 guests, 200 EUR, gluten, milk and peanuts declared, 3 hours.
