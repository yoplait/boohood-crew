#!/usr/bin/env node
// Public copy must never claim a dish is safe, allergen-free or certified (product steering, R3.6).
// Scans marketing, hackathon, README and the deck/video text sources. A line may mention a banned
// word only to deny it ("not certification", "never says safe"), which this check recognises.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TARGETS = ['06-marketing', '05-hackathon', '01-product', 'README.md', 'README.es.md', 'scripts/media']
const EXT = /\.(md|json|py|mjs|txt)$/
const BANNED = [
  /\bsafe (to eat|for (everyone|allerg\w*|all))\b/i,
  /\b(100\s*%\s*)?(allergen|gluten|nut)[- ]free (menu|dish(es)?|food|guaranteed)\b/i,
  /\bcertif(ied|ies) (safe|allergen|food)\b/i,
  /\bguarantee[sd]? (that )?(the )?(food|dish|menu|safety)\b/i,
  /\bapto para (todos|alérgicos)\b/i,
  /\b(menú|plato|platos|comida) (sin alérgenos|libres? de alérgenos|seguros?)\b/i,
  /\bcertifica(do|da)? (que|como) (seguro|sin)\b/i,
]
// Negations that make a mention acceptable on the same line.
const NEGATION = /\b(not|never|no|nunca|no es|ni|without claiming|doesn't|does not)\b/i

const files = []
const walk = (p) => {
  if (!existsSync(p)) return
  if (statSync(p).isDirectory()) {
    for (const n of readdirSync(p)) if (!['raw', 'build', 'voice', 'node_modules', '__pycache__'].includes(n)) walk(join(p, n))
  } else if (EXT.test(p)) files.push(p)
}
for (const t of TARGETS) walk(join(root, t))

const errors = []
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const re of BANNED) {
      if (re.test(line) && !NEGATION.test(line)) errors.push(`${relative(root, f)}:${i + 1}: ${line.trim().slice(0, 140)}`)
    }
  })
}
if (errors.length) {
  console.error(`copy: ${errors.length} banned claim(s)\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`copy OK: ${files.length} files, no safety or certification claims`)
