# Visión de producto y alcance del MVP

[English](MVP-Scope.md) · **Español**

## Visión

**AI-powered community celebrations. One crew. Endless possibilities.**

BooHood ayuda a los vecinos a organizar Halloween juntos. BooHood Event Crew lleva la misma idea a todas las celebraciones del año, dentro de [Kiro Crew](https://kiro.dev/docs/crew/). Una persona describe el evento en un formulario, pulsa **Assemble my Crew** y seis agentes preparan el plan: menú, avisos de alérgenos, horario, voluntarios, lista de la compra, presupuesto e invitación.

## El problema

Preparar una mesa compartida para un edificio o una calle da trabajo: un menú para 30 personas, un presupuesto cerrado, un horario, quién trae qué y las alergias que alguien mencionó en el grupo. Normalmente acaba en manos de una sola persona, en una hoja de cálculo, la noche anterior.

## Para quién es

| Persona | Necesidad |
| --- | --- |
| Organizador (un vecino voluntario) | Un plan completo y realista en minutos, dentro del presupuesto |
| Vecinos con alergias declaradas | Que sus alérgenos se tomen en serio, con etiquetas honestas y sin falsas promesas |
| Administrador de una comunidad BooHood | Las mismas herramientas en cada temporada, no solo en Halloween |

## Alcance del MVP (v0.1)

| Incluido | Estado |
| --- | --- |
| App nativa de Kiro Crew: `app.json`, seis agentes, tres skills, una página del dashboard | Hecho |
| Formulario: tema, nombre, invitados, presupuesto, duración, opciones vegetarianas, alérgenos declarados | Hecho |
| Orquestación de la crew con tarjetas en vivo (Ready, Waiting, Running, Completed, Failed, Cancelled, Requires review) | Hecho |
| Magic Shield determinista sobre los 14 alérgenos de la UE; la IA solo puede subir un aviso | Hecho |
| Raciones, lista de la compra agrupada y presupuesto estimado, calculados en local | Hecho |
| Exportación a Markdown y JSON | Hecho |
| Ocho temas de temporada | Hecho |

## Fuera de alcance (a propósito)

- Certificar que la comida es segura. Magic Shield da información dietética, nunca una certificación.
- Datos reales de vecinos: ni nombres, ni direcciones, ni datos de salud. Los datos de la demo son sintéticos.
- Pagos, pedidos de compra o envío de invitaciones en nombre del usuario.
- Cambiar la app de producción de BooHood o depender de ella.

## Cómo medimos el éxito

- Un plan de Navidad completo con los agentes reales en pocos minutos (validado: ejecución 4, todos los agentes terminaron, 118,55 EUR de 250).
- Todo conflicto declarado sobrevive a la revisión de la IA (test de propiedades P5).
- Ninguna pantalla ni exportación dice que un plato es seguro (R3.6, `make test-copy`).

## Siguiente

Publicar en el Crew App Registry, guardar planes en el almacenamiento de la app y compartir un plan con una comunidad de BooHood.
