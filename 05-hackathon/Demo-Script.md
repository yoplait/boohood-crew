# Demo script

**English** · [Español](Demo-Script.es.md)

The demo video shows **real use**: the app inside the Kiro Crew dashboard on a local gateway, a Christmas demo run with the real agents, and the plan they produce. Nothing is mocked. Waiting time while the agents work is sped up, and the video says so on screen.

## Scenes

| # | Scene | On screen | Narration (summary) |
| --- | --- | --- | --- |
| 1 | Title | Logo, tagline | One crew plans your neighbourhood celebration |
| 2 | Problem | Title card | Menu for 30, a budget, volunteers, and allergies from the group chat |
| 3 | The app in Crew | Dashboard sidebar, app page, disclaimer | A native Kiro Crew app; dietary awareness, not certification |
| 4 | The form | Christmas demo: 30 guests, 250 EUR, 4 h, vegetarian, gluten and tree nuts | Synthetic data, no names |
| 5 | Assemble my Crew | Agent cards change from Ready to Running | Six agents, each in its own Crew chat session |
| 6 | The crew works (sped up) | Cards turn Completed | Recipe Witch, then Magic Shield, then three agents in parallel |
| 7 | Magic Shield | Status table with words and icons | Rules decide; the AI can only raise a warning |
| 8 | Shopping and budget | Shopping list, estimate | Portions and budget are computed locally |
| 9 | Plan and export | Full plan, Markdown / JSON buttons | Ready to share with the neighbours |
| 10 | Built with Kiro | Specs, hooks, property tests | Spec-driven, deterministic safety, 39 tests |
| 11 | End | Install command and repository | Install it in your own Crew |

## Reproduce

Requirements: Kiro Crew gateway running on `localhost:5476`, the app installed and enabled, a signed-in Kiro account, `ffmpeg`, the macOS `say` command, and a Python virtual environment with Pillow, python-pptx and qrcode (`PY` in the Makefile).

```bash
make record   # real run in the dashboard: raw video, timestamps and stills
make deck     # slide decks (the video reuses the cover and end slides)
make images   # marketing images from the stills
make video    # narration, captions, speed-up and the final MP4
```

`make record` reads the dashboard token with `kirocrew token` at run time and keeps it in memory. It is never printed, saved or committed. Each recording triggers a real run, which uses Kiro credits.

Output: `05-hackathon/video/BooHood-Event-Crew-demo.mp4` (1920×1080, H.264 + AAC). Intermediates in `video/raw`, `video/build` and `video/voice` are ignored by git.
