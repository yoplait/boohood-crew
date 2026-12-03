## Summary
- 

## Spec traceability
- Requirements / tasks: (for example `.kiro/specs/event-crew` R3.3, task 5)

## Checks
- [ ] `CI` workflow is green (tests, bundle, manifest, version, docs, copy, audit, secret scan)
- [ ] Title follows Conventional Commits (`feat(scope): …`, `fix: …`, `docs: …`)
- [ ] `ui/dist/index.mjs` rebuilt and committed if `ui/src` changed
- [ ] English and Spanish docs updated together (`make test-docs`)
- [ ] `docs/progress.md` records real verification results
- [ ] Base branch is `dev` (or `main` only for the `dev` → `main` promotion)

## Safety
- [ ] Magic Shield, portions and budget logic stay deterministic and covered by property tests
- [ ] No copy calls a dish safe, allergen-free or certified
- [ ] Only synthetic data; no secrets, tokens or `.app_secret`

## Risk & Rollback
- Risk level: low / medium / high
- Rollback plan: (check out the previous tag, then `make update`)
