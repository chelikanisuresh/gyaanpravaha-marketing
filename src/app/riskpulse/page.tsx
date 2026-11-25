import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'RiskPulse — KPI / KRI / KCI Risk Dashboard | Gyaan Pravaha',
  description: 'Real-time risk monitoring for Banks, NBFCs and SFBs. KPI, KRI and KCI dashboards with breach alerts, heatmaps, and regulatory risk scoring.',
}

const BG = '#8B1535'

const FEATURES = [
  { icon: '📊', title: 'KPI / KRI / KCI Dashboards', desc: 'Define and track Key Performance, Risk, and Control Indicators across every business unit — in one consolidated view.' },
  { icon: '🚨', title: 'Breach Alerts', desc: 'Automatic threshold alerts when any KPI, KRI, or KCI breaches its defined red or amber zone. Instant notifications to the right team.' },
  { icon: '🗺️', title: 'Risk Heatmaps', desc: 'Visual heatmaps showing concentration of risk across departments, geographies, and product lines.' },
  { icon: '📋', title: 'Regulatory Risk Scoring', desc: 'Map indicators directly to RBI obligations — know your risk posture against regulatory expectations at any point in time.' },
  { icon: '📈', title: 'Trend Analytics', desc: 'Historical trend lines for every indicator — spot deterioration before it becomes a breach.' },
  { icon: '📄', title: 'Board & ALCO Reports', desc: 'One-click export of risk dashboards for Board Risk Committee, ALCO, and RBI inspection packs.' },
]

export default function RiskPulsePage() {
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', background: '#fff', color: BG, fontSize: '0.6rem', fontWeight: 800, padding: '3px 12px', borderRadius: '20px', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>NEW</div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem', fontFamily: 'monospace' }}>Risk Intelligence</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            RiskPulse
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: '580px', marginBottom: '2rem' }}>
            Real-time KPI, KRI and KCI monitoring for Banks, NBFCs and Small Finance Banks — with breach alerts, heatmaps, and Board-ready risk reports.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' as const }}>
            <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>Book a Demo</Link>
            <Link href="https://app.gyaanpravaha.com" style={{ display: 'inline-block', background: 'transparent', color: '#fff', padding: '0.85rem 2rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.4)' }}>View Platform</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 2rem', background: '#FDF4F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem' }}>What It Does</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#1A0A0E', marginBottom: '0.75rem' }}>See your risk posture — before the regulator does.</h2>
          <p style={{ color: '#6B3045', maxWidth: '640px', marginBottom: '3rem', fontSize: '1rem', lineHeight: 1.7 }}>
            RiskPulse pulls together KPIs, KRIs, and KCIs from across your institution into a single risk intelligence layer — with automated alerts and audit-ready reports.
          </p>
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
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#fff', marginBottom: '1rem' }}>See RiskPulse in Action</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Book a 30-minute demo — we&apos;ll configure a sample dashboard for your institution type.</p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>Book a Demo</Link>
        </div>
      </section>
    </>
  )
}
