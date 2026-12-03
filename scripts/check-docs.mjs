#!/usr/bin/env node
// Every public *.md has a *.es.md sibling (and vice versa), each links to the
// other at the top, and relative links resolve. Specs, steering, skills and the
// files in ENGLISH_ONLY are English only.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SKIP_DIRS = new Set(['node_modules', '.git', '.kiro', 'skills', 'dist', '.github', '.tmp-local'])
// CHANGELOG.md is generated from English commit subjects.
// Same English-only set as BooHood (see .kiro/steering/structure.md).
const ENGLISH_ONLY = new Set(['CHANGELOG.md', 'AGENTS.md', 'KIRO-PROMPT.md', 'Project-Story.md'])
const files = []
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n)
    if (statSync(p).isDirectory()) { if (!SKIP_DIRS.has(n)) walk(p) } else if (n.endsWith('.md')) files.push(p)
  }
}
walk(root)

const errors = []
let links = 0
for (const f of files) {
  const rel = relative(root, f)
  const name = rel.split('/').pop()
  const text = readFileSync(f, 'utf8')
  if (!ENGLISH_ONLY.has(name)) {
    const es = f.endsWith('.es.md')
    const sibling = es ? f.replace(/\.es\.md$/, '.md') : f.replace(/\.md$/, '.es.md')
    if (!existsSync(sibling)) errors.push(`${rel}: missing language sibling ${relative(root, sibling)}`)
    const sibName = sibling.split('/').pop()
    const head = text.split('\n').slice(0, 5).join('\n')
    if (!head.includes(`](${sibName})`)) errors.push(`${rel}: no link to ${sibName} at the top`)
  }
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = m[1]
    if (/^(https?:|mailto:|#)/.test(target)) continue
    links++
    const path = resolve(dirname(f), target.split('#')[0])
    if (!existsSync(path)) errors.push(`${rel}: broken link ${target}`)
  }
}
if (errors.length) {
  console.error(`docs: ${errors.length} problem(s)\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`docs OK: ${files.length} files, ${links} relative links`)
