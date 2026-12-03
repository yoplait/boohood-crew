# Kiro prompts

The prompts the owner gave Kiro for this repository, in order. The concept and the master implementation brief were prepared with ChatGPT and given to Kiro as the starting point (see [PROVENANCE.md](../PROVENANCE.md)); that brief is not reproduced here. Prompts were written in Spanish and are quoted as written, with an English summary.

## 1. Build the app (v0.1.0)

Starting brief: build BooHood Event Crew as a native Kiro Crew app that extends BooHood without changing it, with the main action "Assemble my Crew", a deterministic Magic Shield that gives dietary awareness and never certification, words and icons instead of colour alone, and synthetic data only. Follow the documented Crew app format only; React, TypeScript and Vite library mode with `@kirocrew/app-sdk` as externals; Zod; Vitest and fast-check; a root `Makefile`; no secrets. These rules became [.kiro/steering/product.md](../.kiro/steering/product.md) and [.kiro/steering/tech.md](../.kiro/steering/tech.md).

## 2. Ship it

> sigue con boohood-crew: commit, PR, CI y release v0.1.0

*Continue with boohood-crew: commit, pull request, CI and release v0.1.0.* Result: PR #1, CI green, release `v0.1.0`.

## 3. Same practices as BooHood

> una cosa en el repo de crew sigues todo lo mismo de releases tags y toda la pesca como el otro

*In the Crew repository, follow exactly the same releases, tags and everything else as the other repository.* Result: comparison with `yoplait/boohood` and the [release-and-marketing spec](../.kiro/specs/release-and-marketing/requirements.md).

> lo q no termino de entender es lo de preprod o nada de vercel si aqui no desplegamos nada no

*Why preprod or Vercel if nothing is deployed here?* Decision: `feature/*` → `dev` → `main`, no `preprod`, no Vercel ([RELEASING.md](../RELEASING.md)).

## 4. Folders, marketing and media

> … de cara al marketing crear aqui una zona de marketing y q tengas tb las mismas carpetas de arquitectura explicaciones y todo lo demas vamos las buenas practicas y crear un video y explicar el uso real asi como ppt e imagenes

*Create a marketing area, the same architecture and explanation folders as the other repository, the same good practices, a video that shows real use, a slide deck and images.*

> dale a todo … sin mi intervencion como debe ser con spec driven development

*Do all of it without my intervention, spec-driven.*

> … no veo mucha coherencia en las carpetas … la coherencia como q no esta muy clara

*The folders are not coherent with the other repository.* Result: the folder map in [.kiro/steering/structure.md](../.kiro/steering/structure.md), mirroring BooHood file by file, plus `06-marketing`.
