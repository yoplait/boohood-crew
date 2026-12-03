# Validación

[English](validation.md)

## Automática

| Comprobación | Comando | Resultado |
|---|---|---|
| Tests unitarios y de propiedades | `make test` | 39/39 pasan |
| Typecheck y bundle | `make build` | `ui/dist/index.mjs` generado |
| Manifiesto y ficheros referenciados | `make validate` | `app.json OK: boohood-event-crew@0.1.0, 6 agents, 3 skills` |
| Pares de idioma y enlaces de la documentación | `make test-docs` | pasa |

Tests de propiedades (fast-check):

- P1 Magic Shield es determinista.
- P2 Una palabra clave de "contiene" de un alérgeno declarado siempre da DECLARED_CONFLICT.
- P3 Sin alérgenos declarados se obtiene NO_DECLARED_CONFLICT.
- P4 Declarar más alérgenos nunca baja la gravedad.
- P5 Una revisión de la IA solo puede subir un estado; DECLARED_CONFLICT se mantiene.
- P6 La consolidación de la compra conserva gramos y mililitros y lista cada artículo una vez.

## Ejecución nativa

Validado el 3 de diciembre de 2026 contra el gateway real de Kiro Crew 0.14.1 en macOS (Apple silicon):

1. `kirocrew app install` copió la app a `~/.kiro/crew/apps/boohood-event-crew` con los permisos `/api/chat` y `/api/chat/slots`.
2. Al activarla, tras confiar solo en esta app, se registraron 6 agentes y 3 skills sin errores.
3. La página cargó en `/apps/boohood-event-crew` dentro del dashboard.
4. Demo de Navidad, ejecución 1: la Recipe Witch real devolvió 6 platos en JSON válido; Magic Shield marcó 2; Event Ghost, Shopping Goblin y Seasonal Designer terminaron; el plan se mostró con los botones de exportar.
5. La ejecución 2 encontró dos fallos, ya corregidos: el diseño se encogía al aparecer el plan, y el agente Magic Shield esperaba para siempre una aprobación de la herramienta `skill_search`.

Las capturas de `assets/screenshots/` salen del dashboard real.
