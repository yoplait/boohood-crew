import { AGENT_NAMES, type AgentRunner } from './crew'
import type { AgentId } from './schemas'

/** Minimal shape of the SDK's permission-scoped client (useAppApi). */
export interface ApiLike {
  get<T = unknown>(path: string, init?: RequestInit): Promise<T>
  post<T = unknown>(path: string, body?: unknown, init?: RequestInit): Promise<T>
  raw(path: string, init?: RequestInit): Promise<Response>
}

interface Msg {
  role?: string
  content?: unknown
  text?: unknown
}

/** Last assistant message text of a slot read from GET /api/chat/slots/{slot}. */
export function lastAssistantText(slot: unknown): string | undefined {
  const s = slot as { messages?: Msg[]; history?: Msg[]; slot?: { messages?: Msg[] } }
  const msgs = s?.messages ?? s?.history ?? s?.slot?.messages ?? []
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i]
    if (m.role === 'assistant' || m.role === 'agent') {
      const t = typeof m.content === 'string' ? m.content : typeof m.text === 'string' ? m.text : flatten(m.content)
      if (t && t.trim()) return t
    }
  }
  return undefined
}

function flatten(c: unknown): string {
  if (!Array.isArray(c)) return ''
  return c.map((p) => (typeof p === 'string' ? p : typeof (p as { text?: unknown })?.text === 'string' ? (p as { text: string }).text : '')).join('')
}

/** Raised when a Crew session waits on a tool approval the app page cannot give. */
export class ApprovalRequiredError extends Error {
  constructor(public session: string) {
    super(`Waiting for a tool approval in Crew session "${session}". Open it from Chat to approve or reject.`)
    this.name = 'ApprovalRequiredError'
  }
}

function pendingApproval(slot: unknown): boolean {
  const s = slot as { pending_approval?: unknown; slot?: { pending_approval?: unknown } }
  return Boolean(s?.pending_approval ?? s?.slot?.pending_approval)
}

function isRunning(slot: unknown): boolean {
  const s = slot as { running?: boolean; busy?: boolean; status?: string; slot?: { running?: boolean } }
  return Boolean(s?.running ?? s?.slot?.running ?? s?.busy ?? (s?.status === 'running'))
}

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((res, rej) => {
    const t = setTimeout(res, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(t)
      rej(new DOMException('Cancelled', 'AbortError'))
    })
  })

/**
 * Runs one agent turn in a dedicated Crew chat session, the same public
 * surface the dashboard chat uses: create the session with the agent, send
 * the prompt, wait for the turn to finish, read the last assistant message.
 */
export function createCrewRunner(api: ApiLike, runId: string, timeoutMs = 6 * 60_000, approvalGraceMs = 20_000): AgentRunner {
  return async (agent: AgentId, prompt: string, signal?: AbortSignal) => {
    const created = await api.post<Record<string, unknown>>('/api/chat/slots', {
      name: `boohood-${runId}-${agent}`,
      agent: AGENT_NAMES[agent],
      title: `BooHood Event Crew · ${agent}`,
    })
    const key = String(created.key ?? created.name ?? created.slot ?? created.id ?? '')
    if (!key) throw new Error('Crew did not return a session key.')

    const res = await api.raw('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slot: key, message: prompt }),
      signal,
    })
    // Drain the stream (SSE) or receipt so the turn is fully delivered.
    await res.text().catch(() => '')

    const deadline = Date.now() + timeoutMs
    let waitingSince: number | null = null
    for (;;) {
      const slot = await api.get(`/api/chat/slots/${encodeURIComponent(key)}`)
      const text = lastAssistantText(slot)
      if (!isRunning(slot) && text) return text
      if (pendingApproval(slot)) {
        waitingSince ??= Date.now()
        if (Date.now() - waitingSince > approvalGraceMs) throw new ApprovalRequiredError(key)
      } else {
        waitingSince = null
      }
      if (Date.now() > deadline) throw new Error(`${agent} timed out.`)
      await sleep(2000, signal)
    }
  }
}
