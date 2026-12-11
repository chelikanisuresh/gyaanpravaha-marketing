'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  OPEN_EVENT, readConsent, writeConsent, logConsent, loadAnalytics, revokeAnalytics,
} from '@/lib/consent'

const BG = '#8B1535'

// Accept and Reject share ONE style object on purpose: same size, weight, colour, click count (s.6(4)).
const choiceBtn: React.CSSProperties = {
  background: BG, color: '#fff', border: `2px solid ${BG}`, borderRadius: '4px',
  padding: '0.7rem 1.5rem', fontSize: '0.9rem', fontWeight: 700, fontFamily: 'inherit',
  cursor: 'pointer', minWidth: '130px',
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const idRef = useRef<string | undefined>(undefined)
  const boxRef = useRef<HTMLDivElement>(null)

  // On load: honour an existing choice, otherwise ask. Nothing non-essential runs before a choice.
  useEffect(() => {
    const rec = readConsent()
    if (rec) {
      idRef.current = rec.id
      setAnalytics(rec.a)
      setMarketing(rec.m)
      if (rec.a) loadAnalytics(rec.m)
    } else {
      setOpen(true)
    }
    const reopen = () => {
      const cur = readConsent()
      if (cur) { setAnalytics(cur.a); setMarketing(cur.m) }
      setPrefs(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (open) boxRef.current?.focus()
  }, [open, prefs])

  const save = useCallback((a: boolean, m: boolean, action: 'accept_all' | 'reject_all' | 'custom') => {
    const hadAnalytics = !!readConsent()?.a
    const rec = writeConsent(a, m, idRef.current)
    idRef.current = rec.id
    logConsent(rec, action)
    setAnalytics(a); setMarketing(m)
    setOpen(false); setPrefs(false)
    if (a) {
      loadAnalytics(m)
    } else if (revokeAnalytics() || hadAnalytics) {
      // Reload so no analytics code remains running after consent is withdrawn.
      window.location.reload()
    }
  }, [])

  if (!open) return null

  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role="dialog"
      aria-label="Cookie and privacy preferences"
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 1000,
        background: '#fff', borderTop: `3px solid ${BG}`, boxShadow: '0 -8px 30px rgba(107,15,40,0.18)',
        padding: '1.25rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom, 0px))', outline: 'none',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.2rem', fontWeight: 700, color: '#1A0A0E', marginBottom: '0.3rem' }}>
              Your privacy choices
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.65, color: '#6B3045', margin: 0 }}>
              We use one strictly necessary cookie to remember this choice. With your consent we also use Google Analytics
              (analytics cookies) to understand how the site is used. Nothing optional is switched on until you choose, and you can change
              or withdraw your choice at any time from &ldquo;Cookie Settings&rdquo; in the footer. See our{' '}
              <Link href="/privacy#cookies" style={{ color: BG, fontWeight: 600 }}>Privacy Policy</Link>.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" style={choiceBtn} onClick={() => save(false, false, 'reject_all')}>Reject all</button>
            <button type="button" style={choiceBtn} onClick={() => save(true, true, 'accept_all')}>Accept all</button>
            <button
              type="button"
              onClick={() => setPrefs(p => !p)}
              aria-expanded={prefs}
              style={{ background: 'none', border: 'none', color: BG, fontWeight: 600, fontSize: '0.85rem', textDecoration: 'underline', cursor: 'pointer', fontFamily: 'inherit', padding: '0.5rem' }}
            >
              Manage preferences
            </button>
          </div>
        </div>

        {prefs && (
          <div style={{ marginTop: '1.1rem', paddingTop: '1.1rem', borderTop: '1px solid #E8C5D0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <Category title="Necessary" on locked
                text="Remembers your cookie choice (gp_consent, 12 months). Always on; no personal data beyond your choice." />
              <Category title="Analytics" on={analytics} onChange={setAnalytics}
                text="Google Analytics: page views, device and approximate location, to help us improve the site. Cookies last up to 13 months." />
              <Category title="Marketing" on={marketing} onChange={setMarketing}
                text="Advertising and remarketing signals. We do not currently run any marketing trackers; this stays off unless you switch it on." />
            </div>
            <div style={{ marginTop: '1rem' }}>
              <button type="button" style={choiceBtn} onClick={() => save(analytics, marketing, 'custom')}>Save my choices</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Category({ title, text, on, locked, onChange }: {
  title: string; text: string; on: boolean; locked?: boolean; onChange?: (v: boolean) => void
}) {
  const id = `consent-${title.toLowerCase()}`
  return (
    <div style={{ background: '#FDF4F7', border: '1px solid #E8C5D0', borderRadius: '6px', padding: '0.9rem 1rem', minWidth: 0 }}>
      <label htmlFor={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', fontWeight: 700, color: '#1A0A0E', fontSize: '0.9rem', cursor: locked ? 'default' : 'pointer' }}>
        <span>{title}{locked ? ' (always on)' : ''}</span>
        <input
          id={id} type="checkbox" checked={on} disabled={locked}
          onChange={e => onChange?.(e.target.checked)}
          style={{ width: '1.15rem', height: '1.15rem', accentColor: BG, flexShrink: 0 }}
        />
      </label>
      <p style={{ fontSize: '0.78rem', lineHeight: 1.6, color: '#6B3045', margin: '0.4rem 0 0' }}>{text}</p>
    </div>
  )
}
