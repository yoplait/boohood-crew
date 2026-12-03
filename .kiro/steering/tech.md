# Technology

- Follow the documented Kiro Crew app format only: https://kiro.dev/docs/crew/apps/ and the manifest reference. Do not invent manifest fields or SDK hooks; check the host's `kirocrew-app-sdk.d.ts` when in doubt.
- UI: React, TypeScript, Vite library mode, `@kirocrew/app-sdk` and `@kirocrew/app-sdk/ui` as externals. Commit `ui/dist/index.mjs`.
- Validation with Zod. Tests with Vitest and fast-check.
- Run tasks with the root `Makefile` (`make check`, `make install`).
- Keep safety-relevant logic (allergens, portions, budget) deterministic and covered by property tests.
- Never commit secrets, tokens or the gateway's `.app_secret`.
