#!/usr/bin/env node
// Smoke test of the INSTALLED app in the local Kiro Crew dashboard, without running agents (no credits):
// the page loads, the Christmas demo fills the form, the crew cards render, and no page errors occur.
// The dashboard token comes from `kirocrew token` and stays in memory. Usage: make smoke
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'

const CREW = (process.env.CREW || 'http://localhost:5476').replace(/\/$/, '')
const url = execFileSync('kirocrew', ['token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).match(/https?:\/\/\S+/)?.[0]
if (!url) throw new Error('kirocrew token did not print a dashboard URL')

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e.message)))
const checks = []
const check = (name, ok) => checks.push([name, ok])
try {
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.goto(`${CREW}/apps/boohood-event-crew`, { waitUntil: 'domcontentloaded' })
  await page.getByText('1. Describe the celebration').waitFor({ timeout: 60_000 })
  check('page renders', true)
  check('disclaimer shown', await page.getByText('It does not certify food safety').first().isVisible())
  await page.getByRole('button', { name: /Christmas demo/ }).click()
  check('Christmas demo fills the form', (await page.getByRole('textbox').first().inputValue()).includes('Christmas'))
  check('six crew cards render', (await page.getByText('Ready', { exact: false }).count()) >= 6)
  check('Assemble my Crew button enabled', await page.getByRole('button', { name: /Assemble my Crew/ }).isEnabled())
} finally {
  await browser.close()
}
check('no page errors', errors.length === 0)
for (const [name, ok] of checks) console.log(`${ok ? '✓' : '✕'} ${name}`)
if (errors.length) console.log(errors.join('\n'))
process.exit(checks.every(([, ok]) => ok) ? 0 : 1)
