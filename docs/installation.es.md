# Instalación

[English](installation.md)

## 1. Instalar Kiro Crew

Sigue https://kiro.dev/docs/crew/installation/. Lo validamos en macOS (Apple silicon) con Kiro Crew 0.14.1:

- la app de escritorio firmada `KiroCrew-arm64.dmg` de https://kiro.dev/downloads/, que arranca un gateway integrado en `http://localhost:5476`;
- la CLI `kirocrew` con `curl -fsSL https://download.crew.kiro.dev/cli.sh | sh`.

Inicia sesión en Kiro (dashboard → Sign in, o `kirocrew kas login`). `kirocrew doctor` muestra el estado.

## 2. Instalar la app

```bash
git clone https://github.com/yoplait/boohood-crew
kirocrew app install ./boohood-crew
```

O directamente desde git: `kirocrew app install https://github.com/yoplait/boohood-crew.git --ref main`.

No hace falta compilar: `ui/dist/index.mjs` está en el repositorio.

## 3. Confiar y activar

Crew bloquea las apps de terceros hasta que confías en ellas. Aprueba **BooHood Event Crew** en el aviso de instalación o activación de la App Store. En un gateway sin interfaz, confía solo en esta app:

```bash
kirocrew config set agent.apps_trusted --value-base64="$(printf '["boohood-event-crew"]' | base64)"
kirocrew app enable boohood-event-crew
```

Al activarla se registran seis agentes (`boohood-event-coordinator`, `boohood-recipe-witch`, `boohood-magic-shield`, `boohood-event-ghost`, `boohood-shopping-goblin`, `boohood-seasonal-designer`) y tres skills.

## 4. Ejecutar la demo

Abre el dashboard (`kirocrew token` imprime el enlace), elige **BooHood Event Crew** en la barra lateral, pulsa **Christmas demo** y después **Assemble my Crew**. Una ejecución completa con agentes reales tarda unos minutos.

## Actualizar o quitar

```bash
make update                               # kirocrew app update boohood-event-crew --source .
kirocrew app disable boohood-event-crew
kirocrew app uninstall boohood-event-crew
```
