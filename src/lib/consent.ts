// Consent management — DPDP Act 2023, Section 6 / Rule 3
// Client-side helpers. Nothing here runs on the server.

export const GA_ID = 'G-J14YW1SK3D'
export const CONSENT_COOKIE = 'gp_consent'
// Bump this whenever the purposes/categories change — it forces a fresh consent request.
export const CONSENT_VERSION = '2026-12-11'
export const OPEN_EVENT = 'gp:open-consent'

// Cookie lifetimes (seconds)
const CONSENT_MAX_AGE = 60 * 60 * 24 * 365 // 12 months, then we ask again
export const GA_COOKIE_EXPIRES = 60 * 60 * 24 * 395 // 13 months

export interface ConsentRecord {
  v: string // consent version
  id: string // random id, used only to link this browser to its consent log entry
  a: boolean // analytics
  m: boolean // marketing
  t: string // ISO timestamp of the choice
}

type GtagFn = (...args: unknown[]) => void
interface GpWindow extends Window {
  dataLayer?: unknown[]
  gtag?: GtagFn
  __gpGaLoaded?: boolean
  [key: `ga-disable-${string}`]: boolean | undefined
}

const w = (): GpWindow => window as unknown as GpWindow

export function readConsent(): ConsentRecord | null {
  try {
    const m = document.cookie.split('; ').find(c => c.startsWith(CONSENT_COOKIE + '='))
    if (!m) return null
    const rec = JSON.parse(decodeURIComponent(m.slice(CONSENT_COOKIE.length + 1))) as ConsentRecord
    if (rec.v !== CONSENT_VERSION || typeof rec.a !== 'boolean' || typeof rec.m !== 'boolean') return null
    return rec
  } catch {
    return null
  }
}

function newId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36)
  }
}

export function writeConsent(a: boolean, m: boolean, prevId?: string): ConsentRecord {
  const rec: ConsentRecord = { v: CONSENT_VERSION, id: prevId || newId(), a, m, t: new Date().toISOString() }
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie =
    `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(rec))}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`
  return rec
}

/** Best-effort server-side log so we can demonstrate consent (s.6(10)). No IP or user-agent is stored. */
export function logConsent(rec: ConsentRecord, action: 'accept_all' | 'reject_all' | 'custom') {
  try {
    fetch('/api/consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: rec.id, v: rec.v, a: rec.a, m: rec.m, action, path: location.pathname }),
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* non-fatal */
  }
}

/**
 * Load Google Analytics. Called ONLY after the visitor grants analytics consent.
 * Until then no request is made to Google at all.
 */
export function loadAnalytics(marketing: boolean) {
  const win = w()
  if (win.__gpGaLoaded) {
    win.gtag?.('consent', 'update', consentSignals(true, marketing))
    return
  }
  win.__gpGaLoaded = true
  win[`ga-disable-${GA_ID}`] = false
  win.dataLayer = win.dataLayer || []
  win.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments)
  }
  win.gtag('consent', 'default', consentSignals(false, false))
  win.gtag('consent', 'update', consentSignals(true, marketing))
  win.gtag('js', new Date())
  win.gtag('config', GA_ID, {
    cookie_expires: GA_COOKIE_EXPIRES,
    cookie_flags: 'SameSite=Lax;Secure',
  })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

function consentSignals(analytics: boolean, marketing: boolean) {
  return {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
  }
}

/** Stop analytics and remove its cookies. Returns true if analytics had been running this session. */
export function revokeAnalytics(): boolean {
  const win = w()
  const wasLoaded = !!win.__gpGaLoaded
  win[`ga-disable-${GA_ID}`] = true
  win.gtag?.('consent', 'update', consentSignals(false, false))
  const host = location.hostname
  const parts = host.split('.')
  const domains = new Set<string | undefined>([undefined, host, '.' + host])
  if (parts.length > 2) domains.add('.' + parts.slice(-2).join('.'))
  document.cookie.split('; ').forEach(c => {
    const name = c.split('=')[0]
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gat')) {
      domains.forEach(d => {
        document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ''}`
      })
    }
  })
  return wasLoaded
}
