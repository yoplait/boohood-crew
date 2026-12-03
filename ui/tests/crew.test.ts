import { describe, expect, it } from 'vitest'
import { THEME_IDS, THEMES } from '../src/lib/themes'
import { extractJson, runCrew, type AgentRunner } from '../src/lib/crew'
import { createCrewRunner, lastAssistantText, type ApiLike } from '../src/lib/crewRunner'
import { toJson, toMarkdown } from '../src/lib/export'
import { DISCLAIMER } from '../src/lib/magicShield'
import { PRESETS } from '../src/lib/presets'
import { AGENT_STATUSES, EventRequestSchema } from '../src/lib/schemas'

const witchReply = `| Dish | ... |\n\n\`\`\`json\n${JSON.stringify({
  recipes: [
    { id: 'nut-roast', name: 'Walnut roast', servings: 10, course: 'main', vegetarian: true, ingredients: [{ name: 'walnuts', quantity: 300, unit: 'g' }, { name: 'onions', quantity: 200, unit: 'g' }], statedAllergens: [], allergenInfo: 'provided' },
    { id: 'soup', name: 'Carrot soup', servings: 10, course: 'starter', vegetarian: true, ingredients: [{ name: 'carrots', quantity: 1, unit: 'kg' }], statedAllergens: [], allergenInfo: 'provided' },
  ],
})}\n\`\`\``

const fakeRunner = (overrides: Partial<Record<string, string | Error>> = {}): AgentRunner => async (agent) => {
  const o = overrides[agent]
  if (o instanceof Error) throw o
  if (o !== undefined) return o
  if (agent === 'recipe-witch') return witchReply
  if (agent === 'magic-shield') return '```json\n{"reviews":[{"recipeId":"nut-roast","status":"NO_DECLARED_CONFLICT","note":"looks fine"}]}\n```'
  return `${agent} notes`
}

describe('themes', () => {
  it('registers the eight *Hood brands', () => {
    expect(THEME_IDS.map((t) => THEMES[t].brand)).toEqual(['BooHood', 'HollyHood', 'BunnyHood', 'FiestaHood', 'LoveHood', 'CarnivalHood', 'HarvestHood', 'PartyHood'])
  })
})

describe('request validation', () => {
  it('accepts the Christmas demo and rejects bad input', () => {
    expect(EventRequestSchema.safeParse(PRESETS.christmas).success).toBe(true)
    expect(EventRequestSchema.safeParse({ ...PRESETS.christmas, guests: 0 }).success).toBe(false)
    expect(EventRequestSchema.safeParse({ ...PRESETS.christmas, declaredAllergens: ['bacon'] }).success).toBe(false)
    expect(EventRequestSchema.safeParse({ ...PRESETS.christmas, budget: { amount: 10, currency: 'euro' } }).success).toBe(false)
  })
})

describe('runCrew', () => {
  it('keeps DECLARED_CONFLICT even when the AI review says otherwise', async () => {
    const plan = await runCrew(PRESETS.christmas, fakeRunner())
    const nut = plan.verdicts.find((v) => v.recipeId === 'nut-roast')!
    expect(nut.status).toBe('DECLARED_CONFLICT')
    expect(plan.menuSource).toBe('crew')
    expect(plan.disclaimer).toBe(DISCLAIMER)
  })

  it('scales the menu to the guests', async () => {
    const plan = await runCrew(PRESETS.christmas, fakeRunner())
    // One main and one starter: each serves 30 guests plus 10%.
    expect(plan.recipes.every((r) => r.servings === 33)).toBe(true)
  })

  it('falls back to the synthetic catalog when the Recipe Witch fails', async () => {
    const plan = await runCrew(PRESETS.christmas, fakeRunner({ 'recipe-witch': new Error('offline') }))
    expect(plan.menuSource).toBe('catalog')
    const witch = plan.agents.find((a) => a.agent === 'recipe-witch')!
    expect(witch.status).toBe('Failed')
    expect(plan.verdicts.some((v) => v.status === 'DECLARED_CONFLICT')).toBe(true)
  })

  it('marks Requires review, not Failed, when an agent waits on a tool approval', async () => {
    const err = Object.assign(new Error('Waiting for a tool approval'), { name: 'ApprovalRequiredError' })
    const plan = await runCrew(PRESETS.christmas, fakeRunner({ 'magic-shield': err }))
    const shield = plan.agents.find((a) => a.agent === 'magic-shield')!
    expect(shield.status).toBe('Requires review')
    expect(shield.source).toBe('deterministic')
    expect(plan.verdicts.find((v) => v.recipeId === 'nut-roast')!.status).toBe('DECLARED_CONFLICT')
  })

  it('marks Requires review when the menu JSON is invalid', async () => {
    const plan = await runCrew(PRESETS.christmas, fakeRunner({ 'recipe-witch': 'no json here' }))
    expect(plan.agents.find((a) => a.agent === 'recipe-witch')!.status).toBe('Requires review')
    expect(plan.menuSource).toBe('catalog')
  })

  it('reports Cancelled when aborted', async () => {
    const ctrl = new AbortController()
    ctrl.abort()
    const plan = await runCrew(PRESETS.halloween, fakeRunner(), () => {}, ctrl.signal)
    expect(plan.agents.find((a) => a.agent === 'coordinator')!.status).toBe('Cancelled')
    expect(plan.agents.find((a) => a.agent === 'event-ghost')!.status).toBe('Cancelled')
  })

  it('only uses the documented agent statuses and emits progress', async () => {
    const seen = new Set<string>()
    await runCrew(PRESETS.christmas, fakeRunner(), (as) => as.forEach((a) => seen.add(a.status)))
    for (const s of seen) expect(AGENT_STATUSES).toContain(s)
    expect(seen.has('Running')).toBe(true)
  })

  it('rejects invalid requests before running any agent', async () => {
    let calls = 0
    await expect(runCrew({ ...PRESETS.christmas, guests: -1 }, async () => { calls++; return '' })).rejects.toThrow()
    expect(calls).toBe(0)
  })
})

describe('Crew chat runner', () => {
  const api = (slot: () => unknown): ApiLike => ({
    post: async () => ({ key: 'boohood-x-magic-shield' }) as never,
    raw: async () => new Response('{}'),
    get: async () => slot() as never,
  })

  it('returns the last assistant message once the turn ends', async () => {
    const run = createCrewRunner(api(() => ({ running: false, messages: [{ role: 'assistant', content: 'done' }] })), 'r')
    await expect(run('magic-shield', 'hi')).resolves.toBe('done')
  })

  it('gives up with ApprovalRequiredError when a session waits on an approval', async () => {
    const run = createCrewRunner(api(() => ({ running: true, pending_approval: true, messages: [] })), 'r', 60_000, 0)
    await expect(run('magic-shield', 'hi')).rejects.toMatchObject({ name: 'ApprovalRequiredError' })
  })
})

describe('export', () => {
  it('writes Markdown with the disclaimer and every dish status, and round-trips JSON', async () => {
    const plan = await runCrew(PRESETS.christmas, fakeRunner())
    const md = toMarkdown(plan)
    expect(md).toContain(DISCLAIMER)
    expect(md).toContain('DECLARED_CONFLICT')
    expect(md).toContain('HollyHood')
    expect(JSON.parse(toJson(plan)).request.guests).toBe(30)
  })
})

describe('parsing agent replies', () => {
  it('extracts the last JSON block', () => {
    expect(extractJson('a ```json\n{"x":1}\n``` b ```json\n{"x":2}\n```')).toEqual({ x: 2 })
    expect(extractJson('reply {"x":3} end')).toEqual({ x: 3 })
    expect(extractJson('nothing')).toBeUndefined()
  })

  it('reads the last assistant message of a slot', () => {
    expect(lastAssistantText({ messages: [{ role: 'user', content: 'hi' }, { role: 'assistant', content: 'menu' }] })).toBe('menu')
    expect(lastAssistantText({ messages: [{ role: 'assistant', content: [{ type: 'text', text: 'a' }, { type: 'text', text: 'b' }] }] })).toBe('ab')
    expect(lastAssistantText({ messages: [] })).toBeUndefined()
  })
})
