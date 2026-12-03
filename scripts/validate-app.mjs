#!/usr/bin/env node
// Checks app.json and the files it references against the rules in the Kiro
// Crew manifest reference (https://kiro.dev/docs/crew/apps/manifest/).
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, isAbsolute, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const fail = (m) => errors.push(m)
const app = JSON.parse(readFileSync(join(root, 'app.json'), 'utf8'))

for (const k of ['name', 'version', 'displayName', 'description']) {
  if (typeof app[k] !== 'string' || !app[k].trim()) fail(`${k} must be a non-empty string`)
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(app.name ?? '')) fail('name must be kebab-case')
if (!/^\d+\.\d+\.\d+$/.test(app.version ?? '')) fail('version must be semver X.Y.Z')

const inside = (p) => {
  if (typeof p !== 'string' || isAbsolute(p)) return false
  const abs = resolve(root, normalize(p))
  return abs === root || abs.startsWith(root + '/')
}
const checkPath = (p, what) => {
  if (!inside(p)) return fail(`${what} path escapes the app root: ${p}`)
  if (!existsSync(join(root, p))) fail(`${what} not found: ${p}`)
}

const agentNames = new Set()
for (const p of app.agents ?? []) {
  checkPath(p, 'agent')
  if (!existsSync(join(root, p))) continue
  const a = JSON.parse(readFileSync(join(root, p), 'utf8'))
  for (const k of ['name', 'description', 'prompt']) if (typeof a[k] !== 'string' || !a[k]) fail(`${p}: ${k} missing`)
  if (!Array.isArray(a.tools)) fail(`${p}: tools must be an array`)
  if (agentNames.has(a.name)) fail(`${p}: duplicate agent name ${a.name}`)
  agentNames.add(a.name)
}
for (const p of app.skills ?? []) {
  checkPath(p, 'skill')
  const f = join(root, p, 'SKILL.md')
  if (!existsSync(f)) { fail(`${p}/SKILL.md missing`); continue }
  const fm = readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---/)
  if (!fm) { fail(`${p}/SKILL.md has no frontmatter`); continue }
  for (const k of ['name', 'description', 'triggers']) if (!new RegExp(`^${k}:`, 'm').test(fm[1])) fail(`${p}/SKILL.md frontmatter missing ${k}`)
}
if (app.ui) {
  // ui.entry is relative to the app's ui/ directory (manifest reference).
  checkPath(join('ui', app.ui.entry), 'ui.entry')
  for (const page of app.ui.pages ?? []) if (!page.route || !page.label) fail('each ui page needs route and label')
}
if (app.iconPath) checkPath(app.iconPath, 'iconPath')
for (const s of app.screenshots ?? []) checkPath(s, 'screenshot')
if ((app.screenshots ?? []).length > 5) fail('at most 5 screenshots')
if ((app.highlights ?? []).length > 10) fail('at most 10 highlights')

const bundle = app.ui?.entry ? join(root, 'ui', app.ui.entry) : ''
if (bundle && existsSync(bundle) && statSync(bundle).size === 0) fail('ui bundle is empty')

if (errors.length) {
  console.error(`app.json: ${errors.length} problem(s)\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`app.json OK: ${app.name}@${app.version}, ${agentNames.size} agents, ${(app.skills ?? []).length} skills`)
