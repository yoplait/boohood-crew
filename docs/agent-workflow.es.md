# Flujo de agentes

[English](agent-workflow.md)

## Desde la página de la app

1. **Validar.** El formulario se valida con `EventRequestSchema`. Si los datos no son válidos, se para aquí y no se ejecuta ningún agente.
2. **Recipe Witch.** Recibe el brief y devuelve una tabla Markdown más un bloque JSON de recetas. La página lo valida con `RecipeWitchOutputSchema`. JSON inválido o ausente → tarjeta `Requires review` y se usa el catálogo sintético.
3. **Raciones.** En local: cada plato sirve su parte de los invitados de su tipo, más un 10 %.
4. **Magic Shield.** Las reglas locales dan un veredicto por plato. Después el agente revisa el menú con esos veredictos y puede devolver `{"reviews": [...]}`. `applyAiReview` se queda con el estado más grave. Tarjeta `Requires review` si algún plato queda marcado.
5. **En paralelo:** Event Ghost (horario y roles), Shopping Goblin (recibe la lista consolidada en local y la estimación) y Seasonal Designer (invitación).
6. **Tarjeta del coordinador.** `Completed` si todos los agentes terminaron, `Requires review` si alguno necesita revisión o falló, `Failed` si fallaron todos, `Cancelled` al cancelar.
7. **Exportar.** Markdown y JSON, ambos con el aviso legal.

```mermaid
sequenceDiagram
  participant P as Página de la app
  participant W as Recipe Witch
  participant MS as Magic Shield
  participant G as Event Ghost
  participant SG as Shopping Goblin
  participant D as Seasonal Designer
  P->>W: brief
  W-->>P: JSON del menú
  P->>P: raciones + veredictos deterministas
  P->>MS: menú + veredictos
  MS-->>P: revisiones (solo suben)
  par
    P->>G: brief + menú
    P->>SG: brief + lista consolidada
    P->>D: brief + tema
  end
  P->>P: EventPlan, exportar
```

## Herramientas y aprobaciones

Los cinco agentes trabajadores declaran `"tools": []` y llevan sus reglas en el prompt, así que responden sin llamar a herramientas. Crew pide al propietario que apruebe las llamadas a herramientas, y una página de app no puede responder a ese aviso. Si una sesión sigue esperando una aprobación más de 20 segundos, su tarjeta muestra `Requires review` con el nombre de la sesión y el plan continúa con las reglas locales. Solo el Event Coordinator mantiene `@kirocrew-core`, porque delega con spawn desde un chat normal donde el propietario puede aprobar.

## Desde un chat de Crew

Elige el agente `boohood-event-coordinator` en un chat de Crew y describe el evento. Delega en los mismos agentes con la herramienta spawn de `@kirocrew-core` y devuelve un único plan en Markdown. En este camino el agente Magic Shield aplica la skill `magic-shield-rules`; el comparador determinista solo se ejecuta en la página de la app.
