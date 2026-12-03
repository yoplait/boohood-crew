# Sistema de diseño

[English](Design-System.md) · **Español**

La página vive dentro del dashboard de Kiro Crew, así que usa los componentes del host (`@kirocrew/app-sdk/ui`: `PageHeader`, `Card`, `Badge`, `StatCard`, `Btn`, `Input`, `Toggle`, `MarkdownRenderer`) y hereda el tema claro u oscuro del dashboard. La identidad de temporada de BooHood llega con los nombres, los emoji y los textos, sin sobrescribir los colores del host.

## Principios

1. **Palabras e iconos, nunca solo color.** Cada estado es una etiqueta más un icono. Los badges añaden el color como tercera señal.
2. **Honestidad sobre los límites.** El aviso legal es lo primero de la página y de cada exportación.
3. **Enseñar a la crew trabajando.** Cada agente tiene su tarjeta con su estado en vivo.
4. **Tranquila por defecto.** Sin animaciones con `prefers-reduced-motion: reduce`.

## Estados de las tarjetas de agente

| Estado | Icono | Significado |
| --- | --- | --- |
| Ready | ○ | Sin empezar |
| Waiting | ⏳ | Esperando a un agente anterior |
| Running | ◐ | Trabajando |
| Completed | ✓ | Terminado con una respuesta válida |
| Failed | ✕ | Error; el plan sigue |
| Cancelled | ⊘ | Parado por el organizador |
| Requires review | ! | La respuesta necesita que la mire una persona (JSON no válido, aprobación de herramienta, fuera de presupuesto) |

## Etiquetas de Magic Shield

| Estado | Se muestra como | Badge |
| --- | --- | --- |
| DECLARED_CONFLICT | ⛔ Declared conflict | danger |
| POSSIBLE_CONFLICT | ⚠️ Possible conflict | warning |
| INFORMATION_MISSING | ❓ Information missing | warning |
| NO_DECLARED_CONFLICT | ○ No declared conflict | neutral |

"No declared conflict" es lo máximo que llega a decir la app. Nunca dice que algo sea seguro, sin alérgenos o certificado.

## Temas de temporada

| Id del tema | Marca | Emoji |
| --- | --- | --- |
| halloween | BooHood | 🎃 |
| christmas | HollyHood | 🎄 |
| easter | BunnyHood | 🐰 |
| summer | FiestaHood | ☀️ |
| valentines | LoveHood | 💌 |
| carnival | CarnivalHood | 🎭 |
| harvest | HarvestHood | 🌾 |
| birthday | PartyHood | 🎂 |

## Paleta de marketing

La página usa el tema del dashboard. Las imágenes de marketing, la presentación y el vídeo usan la paleta nocturna de BooHood para que encajen con la app original:

| Token | Hex | Uso |
| --- | --- | --- |
| Night | `#0D0B1A` | Fondo |
| Card | `#1E1836` | Paneles |
| Line | `#3B2F5E` | Bordes |
| Ink | `#F4ECFF` | Texto principal |
| Muted | `#CDBFE6` | Texto secundario |
| Pumpkin | `#FFAB52` | Acento de marca |
| Cream | `#FFD7A8` | Destacados |
| Violet | `#A98BD6` | Etiquetas |
| Mint / Gold / Coral | `#7EE0C3` / `#FFD166` / `#FF7A7A` | Acentos de estado, siempre junto a palabras |

## Pantallas (dashboard real)

| Pantalla | Archivo |
| --- | --- |
| Formulario | [UI-Mockups/01-form.png](UI-Mockups/01-form.png) |
| Crew trabajando | [UI-Mockups/02-running.png](UI-Mockups/02-running.png) |
| Crew terminada | [UI-Mockups/03-crew-done.png](UI-Mockups/03-crew-done.png) |
| Tabla de Magic Shield | [UI-Mockups/04-magic-shield.png](UI-Mockups/04-magic-shield.png) |
| Plan y exportación | [UI-Mockups/05-plan-export.png](UI-Mockups/05-plan-export.png) |

`UI-Mockups/` guarda capturas reales del dashboard, los mismos archivos que `assets/screenshots/` (que es lo que lista el manifiesto). El logo está en [logo/](logo/BooHood-Event-Crew.png), con una versión de 1024 px, copiado de `assets/icon/logo.png`.
