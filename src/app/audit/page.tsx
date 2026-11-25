import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Audit & Observations — Internal Audit Tracker | Gyaan Pravaha',
  description: 'Manage internal audit findings, track observations to closure, and generate audit-ready reports for Banks, NBFCs and Small Finance Banks.',
}

const BG = '#8B1535'

const FEATURES = [
  { icon: '🔍', title: 'Audit Findings Register', desc: 'Centralised register of all internal audit observations — categorised by severity, function, and regulatory area.' },
  { icon: '✅', title: 'Observation-to-Closure Tracking', desc: 'Assign observations to owners, set due dates, and track closure progress with escalation workflows.' },
  { icon: '📋', title: 'Audit-Ready Reports', desc: 'Generate structured audit reports for internal committees, Board Audit Committee, and RBI inspection teams.' },
  { icon: '🔁', title: 'Recurrence Detection', desc: 'Automatically flag recurring observations across audit cycles — stop the same gap from appearing every year.' },
  { icon: '📊', title: 'Aging Analysis', desc: 'Dashboard view of open observations by age, severity, and business unit — ensure no finding falls through the cracks.' },
  { icon: '🏛️', title: 'RBI Linkage', desc: 'Map each observation to the specific RBI Master Direction, circular, or regulatory guideline it relates to.' },
]

export default function AuditPage() {
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem', fontFamily: 'monospace' }}>Internal Audit</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Audit &amp; Observations
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem' }}>
            Track every internal audit finding from observation to closure — with RBI linkage, severity classification, and Board-ready reporting.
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
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#1A0A0E', marginBottom: '3rem' }}>From observation to closure — in one place.</h2>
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
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Book a 30-minute demo for your institution&apos;s audit team.</p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>Book a Demo</Link>
        </div>
      </section>
    </>
  )
}
