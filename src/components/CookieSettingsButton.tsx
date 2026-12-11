'use client'
import { OPEN_EVENT } from '@/lib/consent'

/** A standing route to review or withdraw consent — reopens the banner (s.6(4)). */
export default function CookieSettingsButton({ style, children }: { style?: React.CSSProperties; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer', ...style }}
    >
      {children ?? 'Cookie Settings'}
    </button>
  )
}
