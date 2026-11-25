import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'CIC Advisory — Credit Information Bureau Management | Gyaan Pravaha',
  description: 'Credit bureau management, TUDF/Metro 2 bureau files, dispute resolution, and 21 RBI CIC circular compliance for Banks and NBFCs.',
}

const BG = '#8B1535'

const FEATURES = [
  { icon: '📋', title: '21 RBI CIC Circulars', desc: 'Complete coverage of all 21 RBI circulars on Credit Information Companies — mapped to your current practices with gap identification.' },
  { icon: '📊', title: 'Bureau File Quality', desc: 'Automated validation of TUDF and Metro 2 bureau submission files — catch rejections before they reach CIBIL, Equifax, Experian, or CRIF.' },
  { icon: '⚖️', title: 'CICRA 2005 Compliance', desc: 'Credit Information Companies Regulation Act 2005 — obligation mapping, compliance assessment, and remediation planning.' },
  { icon: '🔁', title: 'Dispute Resolution Module', desc: 'Structured workflow for managing credit bureau disputes — from consumer complaint receipt to bureau correction and confirmation.' },
  { icon: '📤', title: 'Submission Monitoring', desc: 'Track bureau submission status across all four credit bureaus — identify incomplete or rejected submissions before they affect borrower scores.' },
  { icon: '📈', title: 'Data Quality Analytics', desc: 'Trend analysis of bureau submission quality — rejection rates, error categories, and improvement tracking over time.' },
]

export default function CICSAdvisoryPage() {
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem', fontFamily: 'monospace' }}>Credit Bureau Management</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            CIC Advisory
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem' }}>
            All 21 RBI CIC circulars, TUDF/Metro 2 bureau file validation, dispute resolution workflow, and CICRA 2005 compliance — in one integrated module.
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
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#1A0A0E', marginBottom: '3rem' }}>From bureau submission to dispute closure.</h2>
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

      <section style={{ padding: 'clamp(2rem, 4vw, 3rem) 2rem', background: '#fff', borderTop: '1px solid #E8C5D0', borderBottom: '1px solid #E8C5D0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' as const }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ fontSize: '0.65rem', color: BG, letterSpacing: '0.15em', textTransform: 'uppercase' as const, marginBottom: '0.5rem' }}>Note</div>
            <p style={{ fontSize: '0.9rem', color: '#6B3045', lineHeight: 1.7 }}>
              The CIC Advisory module on the platform is exclusively available to institutions with Credit Information Company (CIC) operations. Access is controlled at the institution level.
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: BG, padding: 'clamp(3rem, 6vw, 5rem) 2rem', textAlign: 'center' as const }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#fff', marginBottom: '1rem' }}>See it in Action</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Book a 30-minute demo for your compliance and credit operations team.</p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>Book a Demo</Link>
        </div>
      </section>
    </>
  )
}
