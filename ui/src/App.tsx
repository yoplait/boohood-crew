import { useAppApi, useNotify } from '@kirocrew/app-sdk'
import { Badge, Btn, Card, CardTitle, Input, MarkdownRenderer, PageHeader, StatCard, Toggle } from '@kirocrew/app-sdk/ui'
import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { ALLERGEN_IDS, ALLERGEN_LABELS, type AllergenId } from './lib/allergens'
import { AGENT_LABELS, CREW_ORDER, runCrew, type EventPlan } from './lib/crew'
import { createCrewRunner } from './lib/crewRunner'
import { toJson, toMarkdown } from './lib/export'
import { DISCLAIMER, STATUS_TEXT } from './lib/magicShield'
import { PRESETS } from './lib/presets'
import type { AgentResult, AgentStatus, EventRequest, ShieldStatus } from './lib/schemas'
import { THEME_IDS, THEMES, type ThemeId } from './lib/themes'

const AGENT_BADGE: Record<AgentStatus, 'ok' | 'err' | 'warn' | 'aim' | 'muted'> = {
  Ready: 'muted',
  Waiting: 'muted',
  Running: 'aim',
  Completed: 'ok',
  Failed: 'err',
  Cancelled: 'muted',
  'Requires review': 'warn',
}
const AGENT_ICON: Record<AgentStatus, string> = {
  Ready: '○',
  Waiting: '⏳',
  Running: '▶',
  Completed: '✓',
  Failed: '✕',
  Cancelled: '⊘',
  'Requires review': '!',
}
const SHIELD_BADGE: Record<ShieldStatus, 'ok' | 'err' | 'warn' | 'muted'> = {
  DECLARED_CONFLICT: 'err',
  POSSIBLE_CONFLICT: 'warn',
  INFORMATION_MISSING: 'warn',
  NO_DECLARED_CONFLICT: 'ok',
}

const grid = (min: number): CSSProperties => ({ display: 'grid', gap: 12, gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` })
const label: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }
const table: CSSProperties = { width: '100%', borderCollapse: 'collapse', fontSize: 13 }
const cell: CSSProperties = { textAlign: 'left', padding: '6px 8px', borderBottom: '1px solid var(--border, rgba(127,127,127,.25))', verticalAlign: 'top' }

function idleAgents(): AgentResult[] {
  return CREW_ORDER.map((agent) => ({ agent, status: 'Ready', summary: '', source: 'crew' }))
}

function download(name: string, type: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function BooHoodEventCrew() {
  const api = useAppApi()
  const notify = useNotify()
  const [req, setReq] = useState<EventRequest>(PRESETS.christmas)
  const [agents, setAgents] = useState<AgentResult[]>(idleAgents)
  const [plan, setPlan] = useState<EventPlan | null>(null)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abort = useRef<AbortController | null>(null)
  const theme = THEMES[req.theme]
  const markdown = useMemo(() => (plan ? toMarkdown(plan) : ''), [plan])

  const update = (patch: Partial<EventRequest>) => setReq((r) => ({ ...r, ...patch }))
  const toggleAllergen = (a: AllergenId) =>
    update({ declaredAllergens: req.declaredAllergens.includes(a) ? req.declaredAllergens.filter((x) => x !== a) : [...req.declaredAllergens, a] })

  async function assemble() {
    setError(null)
    setPlan(null)
    setRunning(true)
    const ctrl = new AbortController()
    abort.current = ctrl
    try {
      const runId = Date.now().toString(36)
      const result = await runCrew(req, createCrewRunner(api, runId), setAgents, ctrl.signal)
      setPlan(result)
      notify(`${result.theme.brand} plan ready`, { type: 'success' })
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      setError(msg)
      notify('The crew could not finish the plan', { type: 'error' })
    } finally {
      setRunning(false)
      abort.current = null
    }
  }

  const slug = req.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'event'

  return (
    <>
      <style>{`@media (prefers-reduced-motion: reduce){.bh-crew *{animation:none!important;transition:none!important}}`}</style>
      <PageHeader
        title={<span>{theme.emoji} BooHood Event Crew</span>}
        subtitle="AI-powered community celebrations. One crew. Endless possibilities."
      />
      <div className="bh-crew px-6 pb-8 overflow-y-auto flex-1 min-h-0" style={{ display: 'grid', gap: 16, alignContent: 'start', gridAutoRows: 'max-content' }}>
        <p role="note" style={{ fontSize: 13, margin: 0, padding: '8px 12px', borderLeft: '4px solid currentColor' }}>
          <strong>Dietary awareness only.</strong> {DISCLAIMER}
        </p>

        <Card>
          <CardTitle>1. Describe the celebration</CardTitle>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <Btn onClick={() => setReq(PRESETS.christmas)} disabled={running}>🎄 Christmas demo</Btn>
            <Btn onClick={() => setReq(PRESETS.halloween)} disabled={running}>🎃 Halloween demo</Btn>
          </div>
          <div style={grid(180)}>
            <label style={label}>
              Theme
              <select value={req.theme} onChange={(e) => update({ theme: e.target.value as ThemeId })} disabled={running} style={{ padding: 6 }}>
                {THEME_IDS.map((id) => (
                  <option key={id} value={id}>{THEMES[id].emoji} {THEMES[id].brand} ({id})</option>
                ))}
              </select>
            </label>
            <label style={label}>
              Event name
              <Input value={req.title} onChange={(e) => update({ title: e.target.value })} disabled={running} maxLength={120} />
            </label>
            <label style={label}>
              Guests
              <Input type="number" min={2} max={500} value={req.guests} onChange={(e) => update({ guests: Number(e.target.value) })} disabled={running} />
            </label>
            <label style={label}>
              Budget ({req.budget.currency})
              <Input type="number" min={1} value={req.budget.amount} onChange={(e) => update({ budget: { ...req.budget, amount: Number(e.target.value) } })} disabled={running} />
            </label>
            <label style={label}>
              Duration (hours)
              <Input type="number" min={1} max={24} value={req.durationHours} onChange={(e) => update({ durationHours: Number(e.target.value) })} disabled={running} />
            </label>
            <div style={label}>
              Vegetarian options
              <Toggle checked={req.vegetarianOptions} onChange={(v) => update({ vegetarianOptions: v })} disabled={running} label="Vegetarian options" />
            </div>
          </div>
          <fieldset style={{ border: 0, padding: 0, marginTop: 12 }} disabled={running}>
            <legend style={{ fontSize: 13, marginBottom: 6 }}>Declared allergens (from neighbours, no names)</legend>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ALLERGEN_IDS.map((a) => (
                <label key={a} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, minHeight: 32 }}>
                  <input type="checkbox" checked={req.declaredAllergens.includes(a)} onChange={() => toggleAllergen(a)} />
                  {ALLERGEN_LABELS[a]}
                </label>
              ))}
            </div>
          </fieldset>
          <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <Btn primary busy={running} onClick={assemble}>👻 Assemble my Crew</Btn>
            {running && <Btn danger onClick={() => abort.current?.abort()}>Cancel</Btn>}
          </div>
          {error && <p role="alert" style={{ marginTop: 8 }}>✕ {error}</p>}
        </Card>

        <Card>
          <CardTitle>2. Your crew</CardTitle>
          <div style={grid(220)} aria-live="polite">
            {agents.map((a) => (
              <div key={a.agent} style={{ border: '1px solid var(--border, rgba(127,127,127,.3))', borderRadius: 10, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong>{AGENT_LABELS[a.agent].icon} {AGENT_LABELS[a.agent].label}</strong>
                  <Badge variant={AGENT_BADGE[a.status]}>{AGENT_ICON[a.status]} {a.status}</Badge>
                </div>
                <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>{AGENT_LABELS[a.agent].role}</div>
                {(a.summary || a.error) && <div style={{ fontSize: 13, marginTop: 6 }}>{a.error ? `Error: ${a.error}` : a.summary}</div>}
                {a.source === 'deterministic' && a.status !== 'Ready' && <div style={{ fontSize: 11, marginTop: 4 }}>Local rules</div>}
              </div>
            ))}
          </div>
        </Card>

        {plan && (
          <>
            <div style={grid(150)}>
              <StatCard label="Guests" value={plan.request.guests} />
              <StatCard label="Dishes" value={plan.recipes.length} />
              <StatCard label="Flagged dishes" value={plan.verdicts.filter((v) => v.status !== 'NO_DECLARED_CONFLICT').length} />
              <StatCard label={`Estimate (${plan.budget.currency})`} value={`${plan.budget.estimatedTotal} / ${plan.budget.budget}`} accent />
            </div>

            <Card>
              <CardTitle>3. Menu and Magic Shield</CardTitle>
              <p style={{ fontSize: 12, marginTop: 0 }}>
                Menu source: {plan.menuSource === 'crew' ? 'Recipe Witch agent' : 'synthetic catalog (agent unavailable)'}. Statuses come from deterministic rules; an AI review can only raise them.
              </p>
              <div style={{ overflowX: 'auto' }}>
                <table style={table}>
                  <thead>
                    <tr><th style={cell}>Dish</th><th style={cell}>Serves</th><th style={cell}>Magic Shield</th><th style={cell}>Reason</th></tr>
                  </thead>
                  <tbody>
                    {plan.recipes.map((r, i) => {
                      const v = plan.verdicts[i]
                      return (
                        <tr key={r.id}>
                          <td style={cell}>{r.name}{r.vegetarian ? ' (V)' : ''}<div style={{ fontSize: 11, opacity: 0.8 }}>{r.course}</div></td>
                          <td style={cell}>{r.servings}</td>
                          <td style={cell}><Badge variant={SHIELD_BADGE[v.status]} title={v.status}>{STATUS_TEXT[v.status].icon} {STATUS_TEXT[v.status].label}</Badge></td>
                          <td style={cell}>{v.reason}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card>
              <CardTitle>4. Shopping list</CardTitle>
              <p style={{ fontSize: 13, marginTop: 0 }}>
                {plan.budget.withinBudget ? '✓ Within budget' : '! Over budget'}: about {plan.budget.estimatedTotal} {plan.budget.currency} of {plan.budget.budget}. Prices are synthetic estimates{plan.budget.fallbackPriced.length ? `; ${plan.budget.fallbackPriced.length} item(s) use a generic per-kg, per-litre or per-unit price` : ''}.
              </p>
              <div style={{ overflowX: 'auto' }}>
                <table style={table}>
                  <thead><tr><th style={cell}>Item</th><th style={cell}>Quantity</th><th style={cell}>Estimate</th></tr></thead>
                  <tbody>
                    {plan.shopping.map((s) => (
                      <tr key={s.name + s.unit}>
                        <td style={cell}>{s.name}</td>
                        <td style={cell}>{s.quantity} {s.unit}</td>
                        <td style={cell}>{s.estimatedCost === null ? 'n/a' : `${s.estimatedCost} ${plan.budget.currency}`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card>
              <CardTitle>5. Full plan</CardTitle>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <Btn onClick={() => download(`${slug}.md`, 'text/markdown', markdown)}>⬇ Export Markdown</Btn>
                <Btn onClick={() => download(`${slug}.json`, 'application/json', toJson(plan))}>⬇ Export JSON</Btn>
              </div>
              <MarkdownRenderer content={markdown} />
            </Card>
          </>
        )}
      </div>
    </>
  )
}
