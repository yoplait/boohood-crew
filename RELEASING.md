# Releases (versions, tags and changelog)

**English** · [Español](RELEASING.es.md)

BooHood Event Crew follows the same flow as [BooHood](https://github.com/yoplait/boohood): Conventional Commits, a `VERSION` file, `v*` tags, and two workflows triggered by each tag: **Update Changelog** (`.github/workflows/changelog.yml`) and **GitHub Release** (`.github/workflows/github-release.yml`).

## Branches (git flow)

```text
feature/* ─PR─▶ dev ─PR─▶ main ─tag vX.Y.Z─▶ GitHub Release
```

| Branch | Purpose | Created from | Merges into |
| --- | --- | --- | --- |
| `feature/<topic>`, `fix/<topic>`, `docs/<topic>`, `chore/<topic>` | One change | `dev` | `dev` |
| `dev` | Integration of finished work | — | `main` |
| `main` | Released code. Releases are tagged here | — | — |
| `hotfix/<topic>` | Urgent fix to a release | `main` | `main`, then back into `dev` |

There is no `preprod` branch. BooHood needs one because Vercel publishes each branch as a website. This app is not deployed anywhere: each user installs a release into their own Kiro Crew gateway, so the GitHub Release is the "production" artefact.

Rules:

1. `main` and `dev` only change through pull requests. The Kiro `guard-shell` hook blocks direct commits on them. The only exception is the `chore(release)` and `chore(changelog)` commits that `make bump` and `make release` create on `main`.
2. GitHub branch protection on `main` and `dev`: the `verify` and `security` CI checks must pass, no force push, no deletion.
3. Pull request merges use the PR title as the merge commit subject, so the PR title must follow Conventional Commits too.
4. Delete the feature branch after it is merged.

## Commits

1. Write each commit as Conventional Commits: `type(optional scope): description`.
   - **Types:** `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `chore`, `ci`, `build`, `revert`.
   - **Breaking changes:** add `!`, for example `feat(manifest)!: rename agent ids`.
   - **Enforcement:** the Kiro `guard-shell` hook blocks commits whose subject does not follow the format.
2. Open pull requests with the template. Merge when **CI** is green.

## Semver for BooHood Event Crew

| Part | When |
| --- | --- |
| **MAJOR** | Breaking change: renamed agents or skills, a manifest change that needs a reinstall, removed permissions or exports |
| **MINOR** | New feature: a new agent, theme, export format or page section |
| **PATCH** | Fixes, prompt and copy changes, dependencies, CI, docs and media |

## `VERSION` file

`VERSION` holds the **next** version to tag. It must match `app.json` and `ui/package.json`. CI checks this with `node scripts/version.mjs check`, and the GitHub Release workflow fails when the tag differs.

After publishing a tag, prepare the next version with `make bump PART=patch|minor|major`. It updates `VERSION`, `app.json`, `ui/package.json` and `ui/package-lock.json`, and commits `chore(release): bump version to X.Y.Z`.

**When to release:** as soon as a user-visible change is on `main`. Use a minor bump for features and a patch bump for fixes, docs and media.

## Cut a release

```bash
# after the dev → main pull request is merged
git switch main
git pull --ff-only
make release               # runs make check, regenerates CHANGELOG.md, creates tag vX.Y.Z (local only)
git push origin main
git push origin vX.Y.Z     # triggers Update Changelog and GitHub Release
make bump PART=patch       # prepare the next version (commits on main)
git push origin main
```

`make release` refuses to run outside `main`, with uncommitted changes, when the versions disagree or when the tag already exists. It runs `make check` and stops if the build changed `ui/dist/index.mjs`. It never pushes. Kiro's `guard-shell` hook allows a normal push and asks for confirmation on any force push.

After a release, merge `main` back into `dev` with a pull request (`chore(flow): sync main into dev`) so the bump commit reaches `dev`.

**No `[skip ci]` in local commits.** GitHub skips every workflow of a push, tag pushes included, when the last commit of the push contains `[skip ci]`. Only the Update Changelog workflow, which pushes with `GITHUB_TOKEN`, uses it.

## What happens on GitHub

| Trigger | Workflow | Result |
| --- | --- | --- |
| Pull request, or push to `dev` or `main` | **CI** | Tests (unit and fast-check properties), typecheck and bundle, committed bundle check, manifest, version sync, docs pairs and links, copy check, `npm audit`, gitleaks |
| Push of tag `v*` | **Update Changelog** | Regenerates `CHANGELOG.md` on `main` and commits `chore(changelog): … [skip ci]` if it changed |
| Push of tag `v*` | **GitHub Release** | Checks the tag against `VERSION` and `app.json`, then creates `BooHood Event Crew vX.Y.Z`: install commands, a link to `CHANGELOG.md` and GitHub's notes categorized by `.github/release.yml` |

## Installing a release

```bash
kirocrew app install https://github.com/yoplait/boohood-crew.git
kirocrew app enable boohood-event-crew
```

To go back to an earlier release, check out its tag in a local clone and run `make update`.

## Changelog

- `CHANGELOG.md` is generated from commit subjects by `scripts/generate_changelog.py` (`make changelog`). Never edit it by hand.
- It lists releases (tags), then one section per day grouped as Features, Fixes, Documentation, and so on. Commits named `chore(changelog):` are skipped.
- It is in English only, because it is generated from English commit messages.

## History

- `v0.1.0` was published by hand before this flow existed: its tag is lightweight and its notes were written manually. It is kept as published. The automated flow starts at `v0.1.1`.

## Manual fallback

If the GitHub Release workflow fails, create the release by hand:

```bash
gh release create vX.Y.Z --repo yoplait/boohood-crew --generate-notes --title "BooHood Event Crew vX.Y.Z"
```
