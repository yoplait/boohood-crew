# Requisitos del hackathon

[English](Requirements.md) · **Español**

BooHood Event Crew es la app de Kiro Crew para el premio extra **Best Kiro Crew App** de Kiroween 2026. No es un envío aparte: el envío de BooHood (categoría **Costume Contest**) enlaza este repositorio y su descripción, desde la misma cuenta de GitHub.

## Cómo cumple la candidatura con el enunciado

| Requisito | Cómo | Prueba |
| --- | --- | --- |
| Una app nativa de Kiro Crew | `app.json` con seis agentes, tres skills y una página del dashboard, solo con campos documentados del manifiesto | `make validate`; instalada y activada en Kiro Crew 0.14.1 ([docs/validation.es.md](../docs/validation.es.md)) |
| Usa la crew, no un solo agente | Recipe Witch, después Magic Shield, después Event Ghost, Shopping Goblin y Seasonal Designer en paralelo; Event Coordinator para la vía del chat | Tarjetas de agente en vivo en el vídeo y las capturas |
| Un trabajo real y útil | Planifica una celebración vecinal completa: menú, alérgenos, horario, voluntarios, compra, presupuesto, invitación | Demo de Navidad, ejecución 4: todos los agentes terminaron, 118,55 EUR de 250, 33 artículos de compra |
| Construida con Kiro | Specs, steering, hooks, tests de propiedades, pruebas reales en el runtime | [04-development/Kiro-Workflow.es.md](../04-development/Kiro-Workflow.es.md), [PROVENANCE.es.md](../PROVENANCE.es.md) |
| Código abierto | Licencia MIT, repositorio público | [LICENSE](../LICENSE) |
| Vídeo de demo | Uso real en el dashboard local, narrado, menos de 3 minutos | `05-hackathon/video/` y [Demo-Script.es.md](Demo-Script.es.md) |
| IA responsable | Reglas de alérgenos deterministas, la IA solo puede subir un aviso, aviso legal en todas partes, datos sintéticos | R3 en [.kiro/specs/event-crew/requirements.md](../.kiro/specs/event-crew/requirements.md) |

## Material de la candidatura

| Elemento | Dónde |
| --- | --- |
| Texto de Devpost (EN/ES; en Devpost se pega el inglés) | [Devpost-Submission.es.md](Devpost-Submission.es.md) |
| Guion de la demo | [Demo-Script.es.md](Demo-Script.es.md) |
| Vídeo de demo | https://youtu.be/snnYt58QiwQ (archivo: `05-hackathon/video/BooHood-Event-Crew-demo.mp4`) |
| Presentación (EN/ES, PPTX y PDF) | `05-hackathon/presentation/` |
| Kit de marketing | [06-marketing](../06-marketing/README.es.md) |
