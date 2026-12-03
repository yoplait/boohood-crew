#!/usr/bin/env node
// Keeps the release version in one place per file and all files in agreement:
// VERSION, app.json, ui/package.json and the root entry of ui/package-lock.json.
//   node scripts/version.mjs check            exit 1 if they differ
//   node scripts/version.mjs get              print the version
//   node scripts/version.mjs bump patch|minor|major
//   node scripts/version.mjs check-tag vX.Y.Z exit 1 if the tag does not match
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SEMVER = /^\d+\.\d+\.\d+$/
const JSON_FILES = ['app.json', 'ui/package.json']
const LOCK = 'ui/package-lock.json'

const read = (p) => readFileSync(join(root, p), 'utf8')
const jsonVersion = (p) => JSON.parse(read(p)).version
const lockVersions = () => {
  const lock = JSON.parse(read(LOCK))
  return [lock.version, lock.packages?.['']?.version]
}

export function versions() {
  const [lockTop, lockRoot] = lockVersions()
  return {
    VERSION: read('VERSION').trim(),
    'app.json': jsonVersion('app.json'),
    'ui/package.json': jsonVersion('ui/package.json'),
    'ui/package-lock.json': lockTop,
    'ui/package-lock.json packages[""]': lockRoot,
  }
}

export function nextVersion(current, part) {
  if (!SEMVER.test(current)) throw new Error(`not semver: ${current}`)
  const [ma, mi, pa] = current.split('.').map(Number)
  if (part === 'major') return `${ma + 1}.0.0`
  if (part === 'minor') return `${ma}.${mi + 1}.0`
  if (part === 'patch') return `${ma}.${mi}.${pa + 1}`
  throw new Error('PART must be patch, minor or major')
}

// Replace only the first top-level "version" value so formatting stays as written.
const setJsonVersion = (text, v) => text.replace(/("version"\s*:\s*")[^"]*(")/, `$1${v}$2`)
const setLockVersion = (text, v) =>
  setJsonVersion(text, v).replace(/("packages"\s*:\s*\{\s*""\s*:\s*\{[^{}]*?"version"\s*:\s*")[^"]*(")/, `$1${v}$2`)

function check() {
  const v = versions()
  const values = new Set(Object.values(v))
  if (values.size !== 1 || !SEMVER.test(v.VERSION)) {
    console.error('Versions disagree:\n' + Object.entries(v).map(([k, x]) => `  ${k}: ${x}`).join('\n'))
    console.error('Fix with: make bump PART=patch|minor|major, or edit VERSION and run node scripts/version.mjs sync')
    process.exit(1)
  }
  console.log(`version OK: ${v.VERSION}`)
}

function write(v) {
  writeFileSync(join(root, 'VERSION'), `${v}\n`)
  for (const p of JSON_FILES) writeFileSync(join(root, p), setJsonVersion(read(p), v))
  writeFileSync(join(root, LOCK), setLockVersion(read(LOCK), v))
}

const [cmd, arg] = process.argv.slice(2)
if (cmd === 'check') check()
else if (cmd === 'get') console.log(read('VERSION').trim())
else if (cmd === 'sync') { write(read('VERSION').trim()); check() }
else if (cmd === 'bump') {
  const cur = read('VERSION').trim()
  const next = nextVersion(cur, arg)
  write(next)
  console.log(`${cur} -> ${next}`)
} else if (cmd === 'check-tag') {
  check()
  const expected = `v${read('VERSION').trim()}`
  if (arg !== expected) {
    console.error(`Tag ${arg} does not match VERSION and app.json (${expected}).`)
    process.exit(1)
  }
  console.log(`tag OK: ${arg}`)
} else {
  console.error('usage: version.mjs check | get | sync | bump <patch|minor|major> | check-tag <vX.Y.Z>')
  process.exit(2)
}
