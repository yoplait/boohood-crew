# Releases (versiones, tags y changelog)

[English](RELEASING.md) · **Español**

BooHood Event Crew sigue el mismo flujo que [BooHood](https://github.com/yoplait/boohood): Conventional Commits, un archivo `VERSION`, tags `v*` y dos workflows que se lanzan con cada tag: **Update Changelog** (`.github/workflows/changelog.yml`) y **GitHub Release** (`.github/workflows/github-release.yml`).

## Ramas (git flow)

```text
feature/* ─PR─▶ dev ─PR─▶ main ─tag vX.Y.Z─▶ GitHub Release
```

| Rama | Para qué | Sale de | Se fusiona en |
| --- | --- | --- | --- |
| `feature/<tema>`, `fix/<tema>`, `docs/<tema>`, `chore/<tema>` | Un cambio | `dev` | `dev` |
| `dev` | Integración del trabajo terminado | — | `main` |
| `main` | Código publicado. Las releases se etiquetan aquí | — | — |
| `hotfix/<tema>` | Arreglo urgente de una release | `main` | `main`, y después de vuelta a `dev` |

No hay rama `preprod`. BooHood la necesita porque Vercel publica cada rama como una web. Esta app no se despliega en ningún sitio: cada persona instala una release en su propio gateway de Kiro Crew, así que la GitHub Release es el artefacto de "producción".

Reglas:

1. `main` y `dev` solo cambian por pull request. El hook `guard-shell` de Kiro bloquea los commits directos en ellas. La única excepción son los commits `chore(release)` y `chore(changelog)` que `make bump` y `make release` crean en `main`.
2. Protección de ramas en GitHub para `main` y `dev`: los checks de CI `verify` y `security` tienen que pasar, sin force push y sin borrado.
3. Los merges de pull request usan el título del PR como asunto del merge commit, así que el título del PR también sigue Conventional Commits.
4. Borra la rama de trabajo después de fusionarla.

## Commits

1. Escribe cada commit en formato Conventional Commits: `tipo(ámbito opcional): descripción`.
   - **Tipos:** `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `chore`, `ci`, `build`, `revert`.
   - **Cambios incompatibles:** añade `!`, por ejemplo `feat(manifest)!: rename agent ids`.
   - **Control:** el hook `guard-shell` de Kiro bloquea los commits cuyo asunto no sigue el formato.
2. Abre los pull requests con la plantilla. Fusiona cuando **CI** esté en verde.

## Semver para BooHood Event Crew

| Parte | Cuándo |
| --- | --- |
| **MAJOR** | Cambio incompatible: agentes o skills renombrados, un cambio del manifiesto que obliga a reinstalar, permisos o exportaciones eliminados |
| **MINOR** | Funcionalidad nueva: un agente, tema, formato de exportación o sección de página nuevos |
| **PATCH** | Arreglos, cambios de prompts y textos, dependencias, CI, docs y material audiovisual |

## Archivo `VERSION`

`VERSION` guarda la **próxima** versión que se va a etiquetar. Tiene que coincidir con `app.json` y `ui/package.json`. CI lo comprueba con `node scripts/version.mjs check`, y el workflow GitHub Release falla si el tag no coincide.

Después de publicar un tag, prepara la siguiente versión con `make bump PART=patch|minor|major`. Actualiza `VERSION`, `app.json`, `ui/package.json` y `ui/package-lock.json`, y hace el commit `chore(release): bump version to X.Y.Z`.

**Cuándo publicar:** en cuanto haya en `main` un cambio visible para el usuario. Sube minor para funcionalidades y patch para arreglos, docs y material audiovisual.

## Publicar una release

```bash
# después de fusionar el pull request dev → main
git switch main
git pull --ff-only
make release               # ejecuta make check, regenera CHANGELOG.md y crea el tag vX.Y.Z (solo en local)
git push origin main
git push origin vX.Y.Z     # lanza Update Changelog y GitHub Release
make bump PART=patch       # prepara la siguiente versión (commit en main)
git push origin main
```

`make release` se niega a ejecutarse fuera de `main`, con cambios sin commit, si las versiones no coinciden o si el tag ya existe. Ejecuta `make check` y se para si el build ha cambiado `ui/dist/index.mjs`. Nunca hace push. El hook `guard-shell` de Kiro permite un push normal y pide confirmación ante cualquier force push.

Después de una release, fusiona `main` de vuelta en `dev` con un pull request (`chore(flow): sync main into dev`) para que el commit del bump llegue a `dev`.

**Nada de `[skip ci]` en commits locales.** GitHub se salta todos los workflows de un push, también los de tags, cuando el último commit del push contiene `[skip ci]`. Solo lo usa el workflow Update Changelog, que hace push con `GITHUB_TOKEN`.

## Qué pasa en GitHub

| Disparador | Workflow | Resultado |
| --- | --- | --- |
| Pull request, o push a `dev` o `main` | **CI** | Tests (unitarios y propiedades fast-check), tipos y bundle, comprobación del bundle commiteado, manifiesto, versiones sincronizadas, pares de idioma y enlaces de las docs, revisión de textos, `npm audit`, gitleaks |
| Push de un tag `v*` | **Update Changelog** | Regenera `CHANGELOG.md` en `main` y hace commit `chore(changelog): … [skip ci]` si ha cambiado |
| Push de un tag `v*` | **GitHub Release** | Comprueba el tag contra `VERSION` y `app.json` y crea `BooHood Event Crew vX.Y.Z`: comandos de instalación, enlace a `CHANGELOG.md` y las notas de GitHub agrupadas según `.github/release.yml` |

## Instalar una release

```bash
kirocrew app install https://github.com/yoplait/boohood-crew.git
kirocrew app enable boohood-event-crew
```

Para volver a una release anterior, haz checkout de su tag en un clon local y ejecuta `make update`.

## Changelog

- `CHANGELOG.md` se genera a partir de los asuntos de los commits con `scripts/generate_changelog.py` (`make changelog`). No se edita a mano.
- Lista las releases (tags) y después una sección por día, agrupada en Features, Fixes, Documentation, etc. Se omiten los commits `chore(changelog):`.
- Está solo en inglés, porque sale de mensajes de commit en inglés.

## Historial

- `v0.1.0` se publicó a mano antes de que existiera este flujo: su tag es ligero y sus notas se escribieron a mano. Se mantiene tal como se publicó. El flujo automático empieza en `v0.1.1`.

## Alternativa manual

Si falla el workflow GitHub Release, crea la release a mano:

```bash
gh release create vX.Y.Z --repo yoplait/boohood-crew --generate-notes --title "BooHood Event Crew vX.Y.Z"
```
