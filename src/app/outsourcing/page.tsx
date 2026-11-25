import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Outsourcing Management — Vendor & Outsourcing Compliance | Gyaan Pravaha',
  description: 'End-to-end outsourcing register, vendor risk scoring, and RBI outsourcing norms compliance for Banks, NBFCs and Small Finance Banks.',
}

const BG = '#8B1535'

const FEATURES = [
  { icon: '📋', title: 'Outsourcing Register', desc: 'Centralised register of every outsourced activity — with vendor details, contract dates, risk category, and regulatory classification.' },
  { icon: '⚠️', title: 'Vendor Risk Scoring', desc: 'Structured risk assessment for each vendor — financial stability, operational resilience, data security, and concentration risk.' },
  { icon: '📜', title: 'RBI Norms Compliance', desc: 'Map every outsourcing arrangement to RBI outsourcing guidelines — identify gaps and track remediation.' },
  { icon: '📄', title: 'Contract Monitoring', desc: 'Track contract expiry dates, renewal windows, and SLA breach notifications — never let an outsourcing contract lapse unreviewed.' },
  { icon: '🔍', title: 'Due Diligence Checklists', desc: 'Standardised due diligence checklists for onboarding new vendors — covering regulatory, financial, and operational dimensions.' },
  { icon: '📊', title: 'Board-Level Reporting', desc: 'Quarterly outsourcing reports for the Board Risk Committee — concentration analysis, risk heat maps, and regulatory compliance status.' },
]

export default function OutsourcingPage() {
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem', fontFamily: 'monospace' }}>Vendor Compliance</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Outsourcing Management
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem' }}>
            End-to-end outsourcing compliance — vendor risk scoring, RBI norms mapping, and Board-ready reports for every outsourced activity.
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
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#1A0A0E', marginBottom: '3rem' }}>Know every vendor. Know every risk.</h2>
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
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Book a 30-minute demo for your compliance and risk team.</p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>Book a Demo</Link>
        </div>
      </section>
    </>
  )
}
