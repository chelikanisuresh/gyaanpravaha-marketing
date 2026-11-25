import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ICAAP — Internal Capital Adequacy Assessment Process | Gyaan Pravaha',
  description: 'Capital adequacy assessment, stress testing and Pillar II reporting for Banks, NBFCs and Small Finance Banks.',
}

const BG = '#8B1535'

const FEATURES = [
  { icon: '🏛️', title: 'Pillar II Capital Assessment', desc: 'Structured ICAAP framework covering Pillar II risks — credit concentration, interest rate, liquidity, strategic, and reputational risk.' },
  { icon: '📉', title: 'Stress Testing', desc: 'Built-in stress test scenarios — baseline, adverse, and severely adverse — with automatic capital impact calculation.' },
  { icon: '📊', title: 'Risk Aggregation', desc: 'Aggregate capital requirements across all risk categories with correlation adjustments and diversification benefits.' },
  { icon: '📋', title: 'ICAAP Document Generation', desc: 'Generate the ICAAP document in RBI-prescribed format — with all required sections, appendices, and Board sign-off workflow.' },
  { icon: '📅', title: 'Annual ICAAP Workflow', desc: 'Guided workflow for the annual ICAAP process — from risk identification through capital planning to Board approval.' },
  { icon: '🔄', title: 'Capital Planning', desc: 'Three-year capital plan linked to your business plan — with capital buffer requirements under different scenarios.' },
]

export default function ICAAPPage() {
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem', fontFamily: 'monospace' }}>Capital Adequacy</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            ICAAP
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem' }}>
            Internal Capital Adequacy Assessment Process — stress testing, risk aggregation, Pillar II reporting, and RBI-ready ICAAP documents.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' as const }}>
            <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>Book a Demo</Link>
            <Link href="https://app.gyaanpravaha.com" style={{ display: 'inline-block', background: 'transparent', color: '#fff', padding: '0.85rem 2rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.4)' }}>View Platform</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 2rem', background: '#FDF4F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem' }}>Capabilities</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#1A0A0E', marginBottom: '3rem' }}>From risk identification to Board sign-off — in one workflow.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{ background: '#fff', border: '1px solid #E8C5D0', borderRadius: '8px', padding: '2rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.25rem', color: '#1A0A0E', marginBottom: '0.6rem', fontWeight: 600 }}>{f.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#6B3045', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: BG, padding: 'clamp(3rem, 6vw, 5rem) 2rem', textAlign: 'center' as const }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#fff', marginBottom: '1rem' }}>See it in Action</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Book a 30-minute demo for your risk management team.</p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>Book a Demo</Link>
        </div>
      </section>
    </>
  )
}
