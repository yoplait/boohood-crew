# Cómo se construyó con Kiro

[English](Kiro-Workflow.md) · **Español**

BooHood Event Crew se construyó con specs primero en el IDE de Kiro: requisitos, después diseño, después tareas y después código, con ficheros de steering y hooks que mantienen al agente dentro de las reglas. El concepto y el brief se prepararon con ChatGPT (ver [PROVENANCE.es.md](../PROVENANCE.es.md)). Los prompts que se le dieron a Kiro están en [KIRO-PROMPT.md](KIRO-PROMPT.md) (en inglés, con las citas originales en español).

## 1. Specs

| Spec | Qué cubre |
| --- | --- |
| [.kiro/specs/event-crew](../.kiro/specs/event-crew/requirements.md) | La app: manifiesto nativo de Crew, Assemble my Crew, Magic Shield, plan y exportación, temas, privacidad |
| [.kiro/specs/release-and-marketing](../.kiro/specs/release-and-marketing/requirements.md) | Git flow, versiones, changelog, releases, carpetas del proyecto, marketing, vídeo y presentación |

Cada spec tiene `requirements.md` (estilo EARS, "WHEN … THEN … SHALL"), `design.md` (componentes, algoritmos, propiedades de corrección) y `tasks.md` (tareas numeradas que citan los requisitos que cumplen). El código y las docs citan los ids de requisito, por ejemplo R3.3 para la regla de solo subir.

## 2. Steering

| Fichero | Regla |
| --- | --- |
| [.kiro/steering/product.md](../.kiro/steering/product.md) | Información dietética, nunca certificación; palabras e iconos; datos sintéticos; no tocar la app de producción de BooHood |
| [.kiro/steering/tech.md](../.kiro/steering/tech.md) | Solo el formato documentado de apps de Crew; React + Vite en modo librería; Zod; Vitest + fast-check; lógica de seguridad determinista; sin secretos |

## 3. Hooks

| Hook | Cuándo salta | Efecto |
| --- | --- | --- |
| `guard-shell` | Antes de cada comando de terminal | Bloquea asuntos de commit que no siguen Conventional Commits, commits directos en `dev` / `main`, `git add -A`, añadir `.env` o `.app_secret`, reescribir el historial y guardar el token del dashboard; pide confirmación antes de un force push |
| `bilingual-docs-sync` | Al guardar una doc pública | Recuerda al agente que actualice la gemela en inglés o español y ejecute `make test-docs` y `make test-copy` |
| `safety-critical-edit` | Al guardar código de alérgenos, Magic Shield, compra o esquemas | Repite los invariantes y pide `make check` |

## 4. Tests basados en propiedades

Las reglas de seguridad están escritas como propiedades y se comprueban con fast-check (`ui/tests/magicShield.test.ts`, `ui/tests/shopping.test.ts`):

- P1 determinismo, P2 contiene → DECLARED_CONFLICT, P3 nada declarado → NO_DECLARED_CONFLICT, P4 monótono, P5 solo sube, P6 la agrupación conserva las cantidades.

Un test de propiedades encontró un error de redondeo: 1001 g se mostraba como 1 kg.

## 5. Pruebas reales en el runtime

Kiro instaló Kiro Crew 0.14.1, leyó la documentación de Crew y el `kirocrew-app-sdk.d.ts` del host, instaló la app en el gateway local y ejecutó la demo de Navidad con los agentes reales. Los dos errores que aparecieron en la ejecución 2 (el diseño se colapsaba y una aprobación de herramienta bloqueaba un agente) se arreglaron antes de la ejecución 4. Ver [docs/validation.es.md](../docs/validation.es.md).

## Flujo local

```bash
make setup        # npm ci en ui/
make check        # build, tests, manifiesto, versiones, pares de idioma, revisión de textos
make update       # lleva los cambios locales a la app instalada
make help         # todos los targets
```

Ramas, commits y releases: [RELEASING.es.md](../RELEASING.es.md).
