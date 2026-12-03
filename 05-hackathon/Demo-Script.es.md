# Guion de la demo

[English](Demo-Script.md) · **Español**

El vídeo de demo enseña **uso real**: la app dentro del dashboard de Kiro Crew en un gateway local, una ejecución de la demo de Navidad con los agentes reales y el plan que producen. No hay nada simulado. La espera mientras trabajan los agentes va acelerada, y el vídeo lo indica en pantalla.

## Escenas

| # | Escena | En pantalla | Narración (resumen) |
| --- | --- | --- | --- |
| 1 | Título | Logo, eslogan | Una crew planifica tu celebración vecinal |
| 2 | Problema | Cartela | Menú para 30, un presupuesto, voluntarios y las alergias del grupo de chat |
| 3 | La app en Crew | Barra lateral del dashboard, página de la app, aviso legal | Una app nativa de Kiro Crew; información dietética, no certificación |
| 4 | El formulario | Demo de Navidad: 30 invitados, 250 EUR, 4 h, vegetariano, gluten y frutos de cáscara | Datos sintéticos, sin nombres |
| 5 | Assemble my Crew | Las tarjetas pasan de Ready a Running | Seis agentes, cada uno en su propia sesión de chat de Crew |
| 6 | La crew trabaja (acelerado) | Las tarjetas pasan a Completed | Recipe Witch, después Magic Shield, después tres agentes en paralelo |
| 7 | Magic Shield | Tabla de estados con palabras e iconos | Las reglas deciden; la IA solo puede subir un aviso |
| 8 | Compra y presupuesto | Lista de la compra, estimación | Raciones y presupuesto se calculan en local |
| 9 | Plan y exportación | Plan completo, botones Markdown / JSON | Listo para compartir con los vecinos |
| 10 | Construida con Kiro | Specs, hooks, tests de propiedades | Specs primero, seguridad determinista, 39 tests |
| 11 | Final | Comando de instalación y repositorio | Instálala en tu propio Crew |

## Reproducir

Requisitos: gateway de Kiro Crew en `localhost:5476`, la app instalada y activada, una cuenta de Kiro con sesión iniciada, `ffmpeg`, el comando `say` de macOS y un entorno virtual de Python con Pillow, python-pptx y qrcode (`PY` en el Makefile).

```bash
make record   # ejecución real en el dashboard: vídeo en bruto, marcas de tiempo y capturas
make deck     # presentaciones (el vídeo reutiliza la portada y la diapositiva final)
make images   # imágenes de marketing a partir de las capturas
make video    # narración, rótulos, aceleración y el MP4 final
```

`make record` lee el token del dashboard con `kirocrew token` al ejecutarse y lo mantiene en memoria. Nunca se imprime, se guarda ni se commitea. Cada grabación lanza una ejecución real, que consume créditos de Kiro.

Resultado: `05-hackathon/video/BooHood-Event-Crew-demo.mp4` (1920×1080, H.264 + AAC). Los intermedios de `video/raw`, `video/build` y `video/voice` están ignorados por git.
