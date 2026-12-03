# Progreso

[English](progress.md)

## 3 de diciembre de 2026: MVP v0.1.0

| Superficie de Kiro | Tarea | Resultado |
|---|---|---|
| Agente de Kiro IDE | Instalar Kiro Crew 0.14.1 (DMG firmado y wheel de `cli.sh`), sesión comprobada con `kirocrew kas whoami` | Gateway en `localhost:5476` |
| Agente de Kiro IDE | Leer la documentación de Crew y el `kirocrew-app-sdk.d.ts` del host, más el manifiesto de la app integrada Design Critique | Se eligió la API de chat como superficie de los agentes |
| Agente de Kiro IDE | `app.json`, seis agentes, tres skills | Instalada y activada: 6 agentes, 3 skills, sin errores |
| Agente de Kiro IDE | Esquemas Zod, Magic Shield, compra, temas, orquestación, página | 39/39 tests, bundle generado |
| Agente de Kiro IDE | Demo de Navidad con agentes reales (ejecución 1) | Plan completo; 6 platos, 2 marcados |
| Agente de Kiro IDE | Correcciones de la ejecución 2: diseño encogido, precios, bloqueo por aprobación de herramienta | Corregido; la ejecución 4 terminó con todos los agentes, 118,55 EUR de 250 |
| Specs y steering de Kiro | `.kiro/specs/event-crew`, `.kiro/steering` | Requisitos, diseño, tareas |

Release `v0.1.0` publicada a mano (PR #1, CI en verde).

## 3 de diciembre de 2026: flujo de releases, carpetas y marketing (v0.1.1)

| Superficie de Kiro | Tarea | Resultado |
|---|---|---|
| Spec de Kiro | `.kiro/specs/release-and-marketing` | Requisitos R1–R9, diseño, 13 tareas |
| Agente de Kiro IDE | Git flow `feature/*` → `dev` → `main`, `VERSION`, `scripts/version.mjs`, changelog, `make bump` / `make release`, workflows Update Changelog y GitHub Release | Rama `dev` creada; `version.mjs check-tag v0.1.0` falla como debe contra `VERSION` 0.1.1 |
| Hooks de Kiro | `guard-shell`, docs bilingües, edición de seguridad | 15 comandos de prueba: los bloqueos y confirmaciones salen como se espera |
| Agente de Kiro IDE | Carpetas `01-product` a `06-marketing` alineadas archivo a archivo con BooHood, `AGENTS.md`, steering `structure` y `testing-and-security` | `make test-docs`: 42 archivos, 175 enlaces; `make test-copy`: sin afirmaciones de seguridad |
| Agente de Kiro IDE | `make record`: ejecución real de la demo de Navidad en el dashboard local, grabada con Playwright (token solo en memoria) | Todos los agentes respondieron en 97 s; 6 platos, 3 marcados; 133,48 EUR de 250; 27 artículos. La tarjeta del agente Magic Shield mostró Requires review, así que se mantuvieron los veredictos de las reglas |
| Agente de Kiro IDE | `make video`: narración, rótulos, espera acelerada (5x, indicado en pantalla) | `05-hackathon/video/BooHood-Event-Crew-demo.mp4`, 2:54, 1920×1080, H.264 + AAC |
| Agente de Kiro IDE | `make deck`: presentaciones EN/ES de 12 diapositivas y PDF (Quick Look, revisadas diapositiva a diapositiva) | `05-hackathon/presentation/` |
| Agente de Kiro IDE | `make images`: tarjeta social, post cuadrado, story a partir de capturas reales | `06-marketing/images/` |

Pendiente: abrir un PR al App Registry de Crew.
