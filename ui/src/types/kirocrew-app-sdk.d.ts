// Subset of the host's generated SDK types (kirocrew-app-sdk.d.ts shipped with
// Kiro Crew 0.14.1). The host resolves these modules at runtime through its
// import map; they are never bundled.
declare module '@kirocrew/app-sdk' {
  export interface AppApi {
    raw(path: string, init?: RequestInit): Promise<Response>
    request<T = unknown>(path: string, init?: RequestInit): Promise<T>
    get<T = unknown>(path: string, init?: RequestInit): Promise<T>
    post<T = unknown>(path: string, body?: unknown, init?: RequestInit): Promise<T>
    put<T = unknown>(path: string, body?: unknown, init?: RequestInit): Promise<T>
    patch<T = unknown>(path: string, body?: unknown, init?: RequestInit): Promise<T>
    del<T = unknown>(path: string, init?: RequestInit): Promise<T>
  }
  export interface AppTheme { mode: 'dark' | 'light'; accent: string; colorTheme: string }
  export function useAppApi(): AppApi
  export function useAppEvents(event: string, callback: (data: unknown) => void): void
  export function useTheme(): AppTheme
  export function useNotify(): (message: string, opts?: { type?: 'info' | 'success' | 'error' }) => void
  export function useNavBadge(): (count: number) => void
  export function useChatLauncher(): { openChat: (opts?: { agent?: string; message?: string; slotKey?: string; autoSend?: boolean }) => void }
}

declare module '@kirocrew/app-sdk/ui' {
  import type React from 'react'
  type Div = Omit<React.ComponentPropsWithoutRef<'div'>, 'dangerouslySetInnerHTML'>
  export function Card(props: Div): React.JSX.Element
  export function CardTitle(props: Omit<React.ComponentPropsWithoutRef<'h3'>, 'dangerouslySetInnerHTML'>): React.JSX.Element
  export const Btn: React.ForwardRefExoticComponent<React.ButtonHTMLAttributes<HTMLButtonElement> & { danger?: boolean; primary?: boolean; busy?: boolean } & React.RefAttributes<HTMLButtonElement>>
  export const Input: React.ForwardRefExoticComponent<React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>>
  export function Badge(props: { variant: 'ok' | 'err' | 'warn' | 'aim' | 'muted'; children: React.ReactNode; title?: string; className?: string }): React.JSX.Element
  export function StatCard(props: { label: string; value?: string | number | null; accent?: boolean }): React.JSX.Element
  export function PageHeader(props: { title: React.ReactNode; subtitle?: string; actions?: React.ReactNode }): React.JSX.Element
  export const Toggle: React.ForwardRefExoticComponent<{ checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; label?: string; id?: string } & React.RefAttributes<HTMLButtonElement>>
  const MarkdownRenderer: React.NamedExoticComponent<{ content: string }>
  export { MarkdownRenderer }
}
