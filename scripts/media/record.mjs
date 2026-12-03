#!/usr/bin/env node
// Records a REAL run of BooHood Event Crew inside the local Kiro Crew dashboard (R8.1).
// - Reads the dashboard access URL from `kirocrew token` and keeps it in memory only (R8.4).
// - Opens the app page, loads the Christmas demo, presses Assemble my Crew and waits for the
//   real agents to finish, then scrolls through the results.
// - Writes 05-hackathon/video/raw/run.webm, raw/marks.json (seconds of each step) and stills in
//   05-hackathon/presentation/img/ (used by the deck, the marketing images and the video).
// Usage: make record   (gateway on CREW, default http://localhost:5476, app enabled)
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const RAW = join(root, '05-hackathon', 'video', 'raw')
const IMG = join(root, '05-hackathon', 'presentation', 'img')
const CREW = (process.env.CREW || 'http://localhost:5476').replace(/\/$/, '')
const APP_PATH = '/apps/boohood-event-crew'
const RUN_TIMEOUT_MS = 12 * 60 * 1000
const W = 1920
const H = 1080

function dashboardUrl() {
  const out = execFileSync('kirocrew', ['token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  const url = out.match(/https?:\/\/\S+/)?.[0]
  if (!url) throw new Error('kirocrew token did not print a dashboard URL (is the gateway running?)')
  return url // never logged or written
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function main() {
  rmSync(RAW, { recursive: true, force: true })
  mkdirSync(RAW, { recursive: true })
  mkdirSync(IMG, { recursive: true })

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
    recordVideo: { dir: RAW, size: { width: W, height: H } },
  })
  const t0 = Date.now()
  const marks = {}
  const mark = (id) => {
    marks[id] = (Date.now() - t0) / 1000
    console.log(`${id.padEnd(10)} ${marks[id].toFixed(1)}s`)
  }
  const page = await context.newPage()
  const still = async (name) => page.screenshot({ path: join(IMG, `${name}.png`) })

  // Authenticate with the token URL, then open the app page.
  await page.goto(dashboardUrl(), { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle').catch(() => {})
  // Dashboard pages that explain Crew (apps and agents). Reviewed before use: they must not show
  // personal chats or credentials.
  for (const [path, name] of [['/apps', 'crew-apps'], ['/agents', 'crew-agents']]) {
    await page.goto(CREW + path, { waitUntil: 'domcontentloaded' }).catch(() => {})
    await sleep(3000)
    await still(name)
  }
  mark('crew-tour')
  await page.goto(CREW + APP_PATH, { waitUntil: 'domcontentloaded' })
  await page.getByText('1. Describe the celebration').waitFor({ timeout: 60_000 })
  await sleep(1500)
  mark('page')
  await still('app-page')

  const scroller = page.locator('.bh-crew')
  const scrollTo = async (text, pause = 2500) => {
    await page.getByText(text, { exact: false }).first().evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    await sleep(pause)
  }

  // Form: Christmas demo (synthetic data).
  await page.getByRole('button', { name: /Christmas demo/ }).click()
  await sleep(2500)
  mark('form')
  await still('form-christmas')

  // Assemble my Crew: real agents start.
  await scrollTo('2. Your crew', 300)
  await scroller.evaluate((el) => el.scrollBy({ top: -260 }))
  await page.getByRole('button', { name: /Assemble my Crew/ }).click()
  mark('assemble')
  await sleep(6000)
  await still('crew-running')

  // Wait for the plan and for no card to be Waiting or Running.
  const deadline = Date.now() + RUN_TIMEOUT_MS
  let midShot = false
  for (;;) {
    if (Date.now() > deadline) throw new Error('the crew did not finish in time')
    const state = await page.evaluate(() => {
      const text = document.querySelector('.bh-crew')?.textContent || ''
      return {
        plan: text.includes('3. Menu and Magic Shield'),
        // Badge text is "<icon> <status>" (AGENT_ICON in ui/src/App.tsx).
        busy: /▶ Running|⏳ Waiting/.test(document.querySelector('.bh-crew [aria-live]')?.textContent || ''),
      }
    })
    if (!midShot && (Date.now() - t0) / 1000 - marks.assemble > 45) {
      await still('crew-working')
      midShot = true
    }
    if (state.plan && !state.busy) break
    await sleep(2000)
  }
  await sleep(2000)
  mark('done')
  await still('crew-done')

  // Results tour.
  await scrollTo('Guests', 3500)
  mark('stats')
  await scrollTo('3. Menu and Magic Shield', 1000)
  mark('shield')
  await sleep(4000)
  await still('magic-shield')
  await scrollTo('4. Shopping list', 1000)
  mark('shopping')
  await sleep(4000)
  await still('shopping')
  await scrollTo('5. Full plan', 1000)
  mark('plan')
  await sleep(3500)
  await still('plan-export')
  await scroller.evaluate((el) => el.scrollBy({ top: 700, behavior: 'smooth' }))
  await sleep(3500)
  mark('end')

  const video = page.video()
  await context.close()
  await browser.close()
  const src = await video.path()
  renameSync(src, join(RAW, 'run.webm'))
  for (const f of readdirSync(RAW)) if (f.endsWith('.webm') && f !== 'run.webm') rmSync(join(RAW, f))
  writeFileSync(join(RAW, 'marks.json'), JSON.stringify(marks, null, 2))
  console.log(`DONE run.webm, crew took ${(marks.done - marks.assemble).toFixed(0)}s`)
}

main().catch((e) => {
  console.error(String(e?.message || e).replace(/token=[^&\s]+/gi, 'token=***'))
  process.exit(1)
})
