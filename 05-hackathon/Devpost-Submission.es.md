# Envío a Devpost: BooHood Event Crew

[English](Devpost-Submission.md) · **Español**

En el formulario de Devpost se pega la versión en inglés. Esta es la misma información en español.

Cómo se envía: no es un envío aparte en Devpost. Forma parte del envío de BooHood (categoría **Costume Contest**), que marca el premio extra **Best Kiro Crew App** y aporta la URL de este repositorio con este texto como descripción de la app de Crew. Los dos repositorios son de la misma cuenta de GitHub (`yoplait`), como piden las reglas.

## Enlaces

- Repositorio (MIT): https://github.com/yoplait/boohood-crew
- App BooHood: https://boohood.app · repo https://github.com/yoplait/boohood
- Vídeo de demo (ejecución real en Kiro Crew): https://youtu.be/snnYt58QiwQ
- Vídeo de demo de BooHood: https://youtu.be/dyiEdwDXEoA

## Eslogan

AI-powered community celebrations. One crew. Endless possibilities.

## Inspiración

BooHood ayuda a los vecinos a organizar Halloween juntos: comunidades privadas, invitaciones con QR, recetas compartidas y etiquetas de alérgenos claras. Los vecinos pidieron la misma ayuda en Navidad, en Pascua y en cada cumpleaños de la calle. Preparar una mesa compartida da trabajo: un menú para 30 personas, un presupuesto, un horario, voluntarios y las alergias que alguien mencionó en el grupo. Es un trabajo para una crew.

## Qué hace

BooHood Event Crew es una app nativa de Kiro Crew. Rellenas un formulario (tema, invitados, presupuesto, duración, opciones vegetarianas, alérgenos declarados) y pulsas **Assemble my Crew**. Seis agentes de Crew se ponen a trabajar:

- **Recipe Witch** propone un menú de temporada como JSON estructurado.
- **Magic Shield** revisa cada plato contra los alérgenos declarados.
- **Event Ghost** escribe el horario, los roles de voluntarios y la decoración.
- **Shopping Goblin** agrupa la lista de la compra y revisa el presupuesto.
- **Seasonal Designer** escribe la invitación.
- **Event Coordinator** ejecuta la misma crew desde un chat normal de Crew.

Cada tarjeta de agente muestra Ready, Waiting, Running, Completed, Failed, Cancelled o Requires review. El plan se exporta a Markdown y JSON. Ocho temas: BooHood, HollyHood, BunnyHood, FiestaHood, LoveHood, CarnivalHood, HarvestHood y PartyHood.

## Seguridad desde el diseño

Los estados de alérgenos (DECLARED_CONFLICT, POSSIBLE_CONFLICT, INFORMATION_MISSING, NO_DECLARED_CONFLICT) salen de reglas deterministas por palabra completa sobre los 14 alérgenos de la UE. El agente Magic Shield solo puede subir un estado, nunca bajarlo, así que un conflicto declarado siempre se mantiene. Las raciones, la lista de la compra y el presupuesto se calculan en local. Las respuestas de los agentes se validan con Zod; una salida no válida pasa al catálogo sintético y se muestra como Requires review. Cada pantalla y exportación lleva el aviso: "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified."

## Cómo lo construimos

- Kiro Crew 0.14.1, instalado desde el DMG firmado para macOS y la wheel de `cli.sh`.
- `app.json` con seis agentes, tres skills y una página del dashboard, siguiendo la referencia del manifiesto. Permisos: solo `/api/chat` y `/api/chat/slots`.
- Página en React compilada con Vite en modo librería, con `@kirocrew/app-sdk` y `@kirocrew/app-sdk/ui` del import map del host.
- Lógica de dominio en TypeScript con Zod, probada con Vitest y propiedades fast-check.
- Construida con Kiro: el concepto y el brief se prepararon con ChatGPT, y Kiro instaló Crew, leyó la documentación y los tipos del SDK del host, y escribió la app, los tests, las specs y las docs. Ver [PROVENANCE.es.md](../PROVENANCE.es.md).

## Retos

- Un agente que llama a una herramienta espera una aprobación del propietario que una página de app no puede dar. Los trabajadores ahora responden sin herramientas, y una sesión que aún espera más de 20 segundos se muestra como Requires review mientras el plan sigue.
- Los nombres de ingredientes que da la IA casi nunca coinciden con una tabla de precios. Ahora los precios se buscan por palabra completa, con un precio genérico indicado como tal.
- Un test de propiedades encontró un error de redondeo: 1001 g se mostraba como 1 kg.

## Qué aprendimos

Mantener deterministas las partes que importan para la seguridad y el dinero, y dejar que los agentes hagan el trabajo creativo alrededor.

## Qué viene

Publicar en el Crew App Registry, guardar planes en el almacenamiento de la app y compartir un plan con una comunidad de BooHood.
