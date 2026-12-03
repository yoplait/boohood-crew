# Installation

[Español](installation.es.md)

## 1. Install Kiro Crew

Follow https://kiro.dev/docs/crew/installation/. We validated on macOS (Apple silicon) with Kiro Crew 0.14.1:

- the signed desktop app `KiroCrew-arm64.dmg` from https://kiro.dev/downloads/, which starts a bundled gateway on `http://localhost:5476`;
- the `kirocrew` CLI from `curl -fsSL https://download.crew.kiro.dev/cli.sh | sh`.

Sign in to Kiro (dashboard → Sign in, or `kirocrew kas login`). `kirocrew doctor` shows the status.

## 2. Install the app

```bash
git clone https://github.com/yoplait/boohood-crew
kirocrew app install ./boohood-crew
```

Or straight from git: `kirocrew app install https://github.com/yoplait/boohood-crew.git --ref main`.

No build step is needed: `ui/dist/index.mjs` is committed.

## 3. Trust and enable

Crew blocks third-party apps until you trust them. Approve **BooHood Event Crew** in the App Store install or enable prompt. On a headless gateway, trust only this app:

```bash
kirocrew config set agent.apps_trusted --value-base64="$(printf '["boohood-event-crew"]' | base64)"
kirocrew app enable boohood-event-crew
```

Enabling registers six agents (`boohood-event-coordinator`, `boohood-recipe-witch`, `boohood-magic-shield`, `boohood-event-ghost`, `boohood-shopping-goblin`, `boohood-seasonal-designer`) and three skills.

## 4. Run the demo

Open the dashboard (`kirocrew token` prints the link), choose **BooHood Event Crew** in the sidebar, press **Christmas demo**, then **Assemble my Crew**. A full run with real agents takes a few minutes.

## Update or remove

```bash
make update                               # kirocrew app update boohood-event-crew --source .
kirocrew app disable boohood-event-crew
kirocrew app uninstall boohood-event-crew
```
