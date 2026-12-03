# 👻 BooHood Event Crew

[English](README.md)

[![CI](https://github.com/yoplait/boohood-crew/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/yoplait/boohood-crew/actions/workflows/ci.yml)
[![GitHub Release](https://github.com/yoplait/boohood-crew/actions/workflows/github-release.yml/badge.svg)](https://github.com/yoplait/boohood-crew/actions/workflows/github-release.yml)
[![Última release](https://img.shields.io/github/v/release/yoplait/boohood-crew)](https://github.com/yoplait/boohood-crew/releases/latest)
[![Licencia: MIT](https://img.shields.io/github/license/yoplait/boohood-crew)](LICENSE)
[![Dependabot](https://img.shields.io/badge/dependabot-enabled-brightgreen?logo=dependabot)](.github/dependabot.yml)
[![App de Kiro Crew](https://img.shields.io/badge/Kiro%20Crew-app-7c3aed)](https://kiro.dev/docs/crew/apps/)
[![Kiroween 2026](https://img.shields.io/badge/Kiroween-2026-ff7518)](https://kiroween.devpost.com/)
[![Vídeo de demo](https://img.shields.io/badge/demo-YouTube-red?logo=youtube)](https://youtu.be/snnYt58QiwQ)

**AI-powered community celebrations. One crew. Endless possibilities.**

BooHood Event Crew es una app nativa de [Kiro Crew](https://kiro.dev/docs/crew/). Describes una celebración del barrio, pulsas **Assemble my Crew** y seis agentes de Crew la planifican: el menú, los avisos de alérgenos, un horario, los roles de voluntarios, una lista de la compra que cabe en el presupuesto y una invitación. Amplía [BooHood](https://boohood.app), nuestra entrada del Costume Contest de Kiroween 2026, a todas las temporadas.

> BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.
>
> (BooHood Event Crew ofrece información dietética basada en los ingredientes declarados y en sugerencias asistidas por IA. No certifica la seguridad alimentaria. Los ingredientes, las etiquetas de los productos y la posible contaminación cruzada deben verificarse de forma independiente.)

![La app dentro del dashboard de Kiro Crew](assets/screenshots/01-form.png)

![Resultados de Magic Shield de una ejecución real](assets/screenshots/04-magic-shield.png)

## La crew

| Agente | Nombre del agente en Crew | Tarea |
|---|---|---|
| 🧭 Event Coordinator | `boohood-event-coordinator` | Dirige la crew desde un chat normal de Crew y monta el plan (delega con `@kirocrew-core`) |
| 🧙 Recipe Witch | `boohood-recipe-witch` | Propone un menú de temporada como JSON estructurado |
| 🛡️ Magic Shield | `boohood-magic-shield` | Revisa cada plato frente a los alérgenos declarados |
| 👻 Event Ghost | `boohood-event-ghost` | Horario, roles de voluntarios, decoración |
| 🛒 Shopping Goblin | `boohood-shopping-goblin` | Agrupa la lista de la compra y comprueba el presupuesto |
| 🎨 Seasonal Designer | `boohood-seasonal-designer` | Invitación y dirección visual |

Cada tarjeta de agente muestra Ready, Waiting, Running, Completed, Failed, Cancelled o Requires review, siempre como texto más un icono.

## Cómo funciona

```mermaid
flowchart LR
  U[Organizador] -->|Assemble my Crew| P[Página de la app]
  P -->|Petición validada con Zod| W[Recipe Witch]
  W -->|JSON del menú| S[Magic Shield determinista]
  S --> M[Agente Magic Shield<br/>solo puede subir un aviso]
  M --> G[Event Ghost]
  M --> SG[Shopping Goblin]
  M --> D[Seasonal Designer]
  S --> L[Raciones, lista de la compra y presupuesto locales]
  G & SG & D & L --> PLAN[Plan]
  PLAN --> X[Exportar Markdown / JSON]
```

La página ejecuta cada agente en su propia sesión de chat de Crew (`POST /api/chat/slots` con el agente y luego `POST /api/chat`), la misma superficie pública que usa la app integrada Design Critique. La app solo pide los permisos `/api/chat` y `/api/chat/slots`.

Todo lo que afecta a la seguridad o al dinero es TypeScript normal, no salida del modelo:

- **Magic Shield** compara los 14 alérgenos de la UE con reglas de palabra completa: DECLARED_CONFLICT > POSSIBLE_CONFLICT > INFORMATION_MISSING > NO_DECLARED_CONFLICT. La revisión de la IA puede mantener o subir un estado, nunca bajarlo, así que un conflicto declarado siempre se mantiene.
- **Raciones**: reparte los invitados entre los platos del mismo tipo, más un 10 %.
- **Lista de la compra**: une ingredientes y convierte g/kg y ml/l. El presupuesto usa precios de referencia sintéticos, marcados como estimaciones.

Si un agente falla o devuelve JSON no válido, su tarjeta lo indica y el plan continúa: el menú pasa a un catálogo sintético y los veredictos de alérgenos salen de las reglas locales.

## Temas de temporada

| Tema | Marca |
|---|---|
| halloween | 🎃 BooHood |
| christmas | 🎄 HollyHood |
| easter | 🐰 BunnyHood |
| summer | ☀️ FiestaHood |
| valentines | 💌 LoveHood |
| carnival | 🎭 CarnivalHood |
| harvest | 🌾 HarvestHood |
| birthday | 🎂 PartyHood |

## Instalación

Necesitas Kiro Crew 0.14 o posterior ([instalación](https://kiro.dev/docs/crew/installation/)) con el gateway en marcha y una cuenta de Kiro iniciada.

Probado el 3 de diciembre de 2026 en Kiro Crew 0.14.1 (macOS), instalando desde esta URL pública exactamente así:

```bash
# 1. Instalar desde GitHub (sin compilar: ui/dist/index.mjs está commiteado)
kirocrew app install https://github.com/yoplait/boohood-crew.git

# 2. Confiar solo en esta app. Crew bloquea las apps de terceros hasta que lo hagas,
#    y `app enable` falla con "third-party app execution is disabled".
#    Si ya confías en otras apps, añade "boohood-event-crew" a tu lista en lugar de sustituirla.
kirocrew config set agent.apps_trusted --value-base64="$(printf '["boohood-event-crew"]' | base64)"

# 3. Activar: registra 6 agentes y 3 skills
kirocrew app enable boohood-event-crew
```

En lugar de los pasos 2 y 3, puedes activar la app desde el panel (Apps → Library) y aprobar **BooHood Event Crew** en el aviso de confianza.

### Pruébala (unos 2 minutos)

1. Abre el panel: `kirocrew token` imprime el enlace.
2. Elige **BooHood Event Crew** en la barra lateral.
3. Pulsa **🎄 Christmas demo** (datos sintéticos: 30 invitados, 250 EUR, gluten y frutos de cáscara declarados) y después **👻 Assemble my Crew**.
4. Mira cómo cambian de estado las seis tarjetas de agente. En nuestra ejecución grabada la crew terminó en 97 segundos. Después baja hasta la tabla de Magic Shield, la lista de la compra y el plan completo, y expórtalo a Markdown o JSON.

No hace falta login, clave de API ni configuración extra, solo Kiro Crew con sesión iniciada. Todos los datos son sintéticos.

Más detalle: [docs/installation.es.md](docs/installation.es.md).

## Desarrollo

```bash
make setup      # npm ci en ui/
make check      # typecheck, build de ui/dist/index.mjs, tests, validación del manifiesto
make update     # lleva los cambios locales a la app instalada
```

`ui/dist/index.mjs` está en el repositorio porque Crew lo sirve tal cual. La CI lo vuelve a generar y falla si es distinto.

Tests: 39 tests de Vitest, con propiedades de fast-check para determinismo, severidad monótona, combinación con la IA que solo sube y consolidación que conserva las cantidades. Ver [docs/validation.es.md](docs/validation.es.md).

## Carpetas del proyecto

| Carpeta | Contenido |
|---|---|
| [01-product](01-product/MVP-Scope.es.md) | Visión, personas, alcance del MVP |
| [02-architecture](02-architecture/README.es.md) | Arquitectura, diagrama, secuencia de ejecución, decisiones |
| [03-design](03-design/Design-System.es.md) | Sistema de diseño, estados, temas, paleta |
| [04-development](04-development/Kiro-Workflow.es.md) | Cómo se construyó con Kiro: specs, steering, hooks, tests |
| [05-hackathon](05-hackathon/Requirements.es.md) | Requisitos de Kiroween, texto de Devpost, guion de la demo, vídeo, presentación |
| [06-marketing](06-marketing/README.es.md) | Posicionamiento, plan de lanzamiento, posts para redes, kit de prensa, imágenes |

## Documentación

- [Arquitectura](docs/architecture.es.md)
- [Flujo de agentes](docs/agent-workflow.es.md)
- [Instalación](docs/installation.es.md)
- [Validación](docs/validation.es.md)
- [Progreso](docs/progress.es.md)
- [Releases](RELEASING.es.md) y [changelog](CHANGELOG.md) (en inglés, se genera de los commits)
- [Procedencia](PROVENANCE.es.md)
- [Envío a Devpost](05-hackathon/Devpost-Submission.es.md) (en Devpost se pega la versión en inglés)
- Spec de Kiro: [requirements](.kiro/specs/event-crew/requirements.md), [design](.kiro/specs/event-crew/design.md), [tasks](.kiro/specs/event-crew/tasks.md)

## Relacionado

- App BooHood: https://boohood.app · repo https://github.com/yoplait/boohood
- Vídeo de demo (ejecución real en Kiro Crew): https://youtu.be/snnYt58QiwQ · archivo: [05-hackathon/video/BooHood-Event-Crew-demo.mp4](05-hackathon/video/BooHood-Event-Crew-demo.mp4)
- Vídeo de demo de BooHood: https://youtu.be/dyiEdwDXEoA

## Licencia

[MIT](LICENSE). Los datos de demo son sintéticos.
