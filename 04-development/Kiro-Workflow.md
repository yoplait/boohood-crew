# How it was built with Kiro

**English** · [Español](Kiro-Workflow.es.md)

BooHood Event Crew was built spec-first in the Kiro IDE: requirements, then design, then tasks, then code, with steering files and hooks keeping the agent inside the rules. The concept and brief were prepared with ChatGPT (see [PROVENANCE.md](../PROVENANCE.md)). The prompts given to Kiro are in [KIRO-PROMPT.md](KIRO-PROMPT.md).

## 1. Specs

| Spec | What it covers |
| --- | --- |
| [.kiro/specs/event-crew](../.kiro/specs/event-crew/requirements.md) | The app: native Crew manifest, Assemble my Crew, Magic Shield, plan and export, themes, privacy |
| [.kiro/specs/release-and-marketing](../.kiro/specs/release-and-marketing/requirements.md) | Git flow, versions, changelog, releases, project folders, marketing, video and deck |

Each spec has `requirements.md` (EARS-style "WHEN … THEN … SHALL"), `design.md` (components, algorithms, correctness properties) and `tasks.md` (numbered tasks that cite the requirements they satisfy). Code and docs reference requirement ids, for example R3.3 for the raise-only rule.

## 2. Steering

| File | Rule |
| --- | --- |
| [.kiro/steering/product.md](../.kiro/steering/product.md) | Dietary awareness, never certification; words and icons; synthetic data; do not touch the BooHood production app |
| [.kiro/steering/tech.md](../.kiro/steering/tech.md) | Documented Crew app format only; React + Vite library mode; Zod; Vitest + fast-check; deterministic safety logic; no secrets |

## 3. Hooks

| Hook | Trigger | Effect |
| --- | --- | --- |
| `guard-shell` | Before every shell command | Blocks non-Conventional commit subjects, direct commits on `dev` / `main`, `git add -A`, staging `.env` or `.app_secret`, history rewrites, saving the dashboard token; asks before a force push |
| `bilingual-docs-sync` | After saving a public doc | Reminds the agent to update the English or Spanish twin and run `make test-docs` and `make test-copy` |
| `safety-critical-edit` | After saving allergen, Magic Shield, shopping or schema code | Restates the invariants and asks for `make check` |

## 4. Property-based tests

The safety rules are written as properties and checked with fast-check (`ui/tests/magicShield.test.ts`, `ui/tests/shopping.test.ts`):

- P1 determinism, P2 contains → DECLARED_CONFLICT, P3 nothing declared → NO_DECLARED_CONFLICT, P4 monotonic, P5 raise-only, P6 quantity-preserving consolidation.

A property test caught a rounding bug: 1001 g was shown as 1 kg.

## 5. Real runtime checks

Kiro installed Kiro Crew 0.14.1, read the Crew docs and the host's `kirocrew-app-sdk.d.ts`, installed the app into the local gateway and ran the Christmas demo with the real agents. Two bugs found on run 2 (layout collapse, tool-approval stall) were fixed before run 4. See [docs/validation.md](../docs/validation.md).

## Local workflow

```bash
make setup        # npm ci in ui/
make check        # build, tests, manifest, version sync, docs pairs, copy check
make update       # push local changes into the installed app
make help         # every target
```

Branches, commits and releases: [RELEASING.md](../RELEASING.md).
