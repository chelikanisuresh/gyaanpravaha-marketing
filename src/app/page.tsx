import type { Metadata } from 'next'
import Link from 'next/link'
import HeroAnimation from '@/components/HeroAnimation'
import TestimonialsSection from '@/components/TestimonialsSection'

export const metadata: Metadata = {
  title: 'RBI Compliance Advisory for NBFCs, SFBs & Banks | Gyaan Pravaha',
  description: 'Practitioner-grade BFSI advisory — RBI Master Directions compliance, LOS/LMS technology, DPDPA, CIC obligations. 25+ years across Piramal Finance, Axis Bank, HDFC Bank. Mumbai.',
  alternates: { canonical: 'https://gyaanpravaha.com' },
}

const BG = '#8B1535'
const BG_DARK = '#6B0F28'

const SERVICES = [
  { icon: '⚖️', practice: 'Practice B', title: 'RBI Regulatory Compliance', desc: 'Master Directions mapping, inspection readiness, KYC/AML, Digital Lending Guidelines, NPA/IRACP alignment.', href: '/services/rbi-compliance' },
  { icon: '⚙️', practice: 'Practice A', title: 'LOS / LMS Technology', desc: 'Lending system architecture, cloud migration, ML scorecards, eKYC, Video KYC, CKYC integration.', href: '/services/los-lms' },
  { icon: '🔒', practice: 'Practice C', title: 'DPDPA / Data Protection', desc: 'DPDPA readiness, DPO programme, consent frameworks, breach notification, vendor data contracts.', href: '/services/dpdpa' },
  { icon: '📊', practice: 'Practice D', title: 'Credit & Institutional', desc: 'Credit policy design, underwriting automation, risk modelling, portfolio quality management.', href: '/services/credit' },
  { icon: '🏦', practice: 'Practice E', title: 'CIC Advisory', desc: '21 RBI CIC circulars, CICRA 2005, bureau submission quality, TUDF/Metro 2, dispute resolution.', href: '/services/cic' },
  { icon: '🎓', practice: 'Practice F', title: 'Corporate Training', desc: 'Practitioner-led programmes — RBI compliance, cyber risk, digital lending, DPDPA. ASCI Guest Faculty.', href: '/services/training' },
]

const STATS = [
  { value: '25+', label: 'Years in BFSI' },
  { value: '₹3L+Cr', label: 'Lending Book at Axis Bank' },
  { value: '200+', label: 'Securitisation Transactions' },
  { value: '26+', label: 'Institutions on ComplianceOS' },
]

const PRODUCTS = [
  { href: '/complianceos', label: 'ComplianceOS', category: 'Compliance Management', desc: '731+ mapped RBI obligations, regulatory calendar, circular tracking, audit-ready reporting.' },
  { href: '/riskpulse', label: 'RiskPulse', category: 'Risk Intelligence', desc: 'KPI / KRI / KCI dashboards with breach alerts, heatmaps, and regulatory risk scoring.', badge: 'NEW' },
  { href: '/audit', label: 'Audit & Observations', category: 'Internal Audit', desc: 'Manage internal audit findings, track observations to closure, generate audit-ready reports.' },
  { href: '/regulatory-reports', label: 'Regulatory Reports', category: 'Submissions', desc: 'Automate RBI and NABARD report submissions — reduce manual effort, eliminate errors.' },
  { href: '/outsourcing', label: 'Outsourcing Management', category: 'Vendor Compliance', desc: 'End-to-end outsourcing register, vendor risk scoring, RBI outsourcing norms compliance.' },
  { href: '/icaap', label: 'ICAAP', category: 'Capital Adequacy', desc: 'Internal Capital Adequacy Assessment Process — stress testing, risk aggregation, Pillar II reporting.' },
  { href: '/learning', label: 'Learning & Certification', category: 'Compliance Learning', desc: 'Online compliance courses — RBI, DPDPA, Digital Lending, KYC/AML, CIC. Certificates included.' },
  { href: '/cic-advisory', label: 'CIC Advisory', category: 'Credit Bureau', desc: '21 RBI CIC circulars, TUDF/Metro 2 bureau files, dispute resolution module for credit bureaus.' },
  { href: '/drip', label: 'DRIP', category: 'Data Risk Intelligence', desc: 'DPDPA compliance scanning — detects Aadhaar, PAN, bank accounts across every branch machine. On-premise, VAPT-clean.', badge: 'PREMIUM' },
]

const BLOG_POSTS = [
  { badge: 'RBI', title: 'Digital Lending Guidelines Two Years On — Where Most NBFCs Are Still Non-Compliant', href: '/insights/digital-lending-guidelines-nbfc-compliance' },
  { badge: 'DPDPA', title: 'DPDPA 2023 — What Every NBFC Needs to Do Before the Rules Are Notified', href: '/insights/dpdpa-2023-nbfc-compliance-guide' },
  { badge: 'CIC', title: 'The 21 RBI Circulars on Credit Information Every NBFC Compliance Head Must Know', href: '/insights/21-rbi-circulars-credit-information-nbfc' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 7rem) 2rem', position: 'relative', overflow: 'hidden', minHeight: '520px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '560px', width: '100%' }}>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1.5rem', fontFamily: 'monospace' }}>
              Independent BFSI Advisor · Mumbai, India
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#fff', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
              RBI Compliance &amp; BFSI Advisory<br />
              <span style={{ color: '#F0D9E0' }}>That Comes From Within.</span>
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '2rem' }}>
              Practitioner-grade advisory for Banks, NBFCs, and Small Finance Banks — across 6 practice areas and 9 integrated products.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' as const, marginBottom: '2.5rem' }}>
              <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '0.8rem 2rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>Book a Demo</Link>
              <Link href="/about" style={{ display: 'inline-block', background: 'transparent', color: '#fff', padding: '0.8rem 2rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.4)' }}>View Profile</Link>
            </div>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {[{ val: '25+', lbl: 'Years BFSI' }, { val: '₹3L+Cr', lbl: 'Lending Book' }, { val: '200+', lbl: 'Securitisations' }].map(s => (
                <div key={s.lbl}>
                  <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.5rem', fontWeight: 700, color: '#F0D9E0' }}>{s.val}</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', marginTop: '2px' }}>{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <HeroAnimation />
        <div style={{
          position: 'absolute', right: 0, top: 0, width: '100%', height: '100%',
          background: 'radial-gradient(ellipse at 80% 50%, rgba(240,217,224,0.08) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0,
        }} />
      </section>

      {/* Stats strip */}
      <section style={{ background: BG_DARK, borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', textAlign: 'center' as const }}>
          {STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700, color: '#F0D9E0' }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Advisory practices */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 2rem', background: '#FDF4F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem' }}>Advisory Practice Areas</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#1A0A0E', marginBottom: '1rem' }}>Six Integrated Practices</h2>
          <p style={{ color: '#6B3045', maxWidth: '600px', marginBottom: '3rem', fontSize: '1rem', lineHeight: 1.7 }}>
            Each draws on direct, institutional experience — not desk research.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {SERVICES.map(svc => (
              <Link key={svc.href} href={svc.href} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ background: '#fff', border: '1px solid #E8C5D0', borderRadius: '8px', padding: '2rem', height: '100%', transition: 'border-color 0.2s' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{svc.icon}</div>
                  <div style={{ fontSize: '0.6rem', color: BG, letterSpacing: '0.15em', textTransform: 'uppercase' as const, marginBottom: '0.5rem' }}>{svc.practice}</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.35rem', color: '#1A0A0E', marginBottom: '0.75rem', fontWeight: 600 }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B3045', lineHeight: 1.7 }}>{svc.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products — all 9 */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 2rem', background: '#fff', borderTop: '1px solid #E8C5D0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center' as const, marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem' }}>Products</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#1A0A0E', marginBottom: '0.75rem' }}>Nine Products. One Platform.</h2>
            <p style={{ color: '#6B3045', maxWidth: '580px', margin: '0 auto', fontSize: '1rem', lineHeight: 1.7 }}>
              Built from practitioner experience — every module reflects what a compliance head actually needs on the floor.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {PRODUCTS.map(prod => (
              <Link key={prod.href} href={prod.href} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ background: '#FDF4F7', border: '1px solid #E8C5D0', borderRadius: '8px', padding: '1.75rem', height: '100%', position: 'relative' as const }}>
                  {prod.badge && (
                    <span style={{ position: 'absolute' as const, top: '1rem', right: '1rem', fontSize: '0.6rem', background: prod.badge === 'NEW' ? BG : '#F0D9E0', color: prod.badge === 'NEW' ? '#fff' : BG, padding: '2px 8px', borderRadius: '20px', fontWeight: 800, letterSpacing: '0.1em' }}>
                      {prod.badge}
                    </span>
                  )}
                  <div style={{ fontSize: '0.6rem', color: BG, letterSpacing: '0.15em', textTransform: 'uppercase' as const, marginBottom: '0.5rem' }}>{prod.category}</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.4rem', color: '#1A0A0E', marginBottom: '0.6rem', fontWeight: 700 }}>{prod.label}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#6B3045', lineHeight: 1.7 }}>{prod.desc}</p>
                  <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: BG, fontWeight: 600 }}>Learn more →</div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center' as const, marginTop: '2.5rem' }}>
            <Link href="/contact" style={{ display: 'inline-block', background: BG, color: '#fff', padding: '0.85rem 2.25rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Book a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 2rem', background: '#FDF4F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem' }}>Insights</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#1A0A0E', marginBottom: '2rem' }}>From the Practice</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {BLOG_POSTS.map(post => (
              <Link key={post.href} href={post.href} style={{ textDecoration: 'none' }}>
                <div style={{ background: '#fff', border: '1px solid #E8C5D0', borderRadius: '8px', padding: '2rem' }}>
                  <span style={{ display: 'inline-block', background: '#F0D9E0', color: BG, fontSize: '0.6rem', letterSpacing: '0.12em', padding: '0.2rem 0.6rem', borderRadius: '2px', marginBottom: '0.75rem' }}>{post.badge}</span>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.1rem', color: '#1A0A0E', lineHeight: 1.4, fontWeight: 600 }}>{post.title}</h3>
                  <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: BG, fontWeight: 600 }}>Read →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: 'clamp(3rem, 5vw, 4rem) 2rem', background: '#fff', borderTop: '1px solid #E8C5D0', borderBottom: '1px solid #E8C5D0' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' as const }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: BG, marginBottom: '0.75rem', fontFamily: 'monospace' }}>Regulatory Intelligence</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#1A0A0E', marginBottom: '0.75rem' }}>Stay Ahead of RBI Circulars</h2>
          <p style={{ color: '#6B3045', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            New regulatory analysis delivered to your inbox — whenever a material RBI circular or amendment is published. No noise. No marketing. Just the compliance intelligence your institution needs.
          </p>
          <form
            action="https://formspree.io/f/gyaanpravaha" data-turbo="false"
            method="POST"
            style={{ display: 'flex', gap: '0.75rem', maxWidth: '460px', margin: '0 auto', flexWrap: 'wrap' as const }}
          >
            <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            <input
              type="email"
              name="email"
              placeholder="your@institution.com"
              required
              style={{
                flex: 1, minWidth: '200px', padding: '0.75rem 1rem',
                border: '1px solid #E8C5D0', borderRadius: '4px',
                fontFamily: 'inherit', fontSize: '0.9rem',
                background: '#FDF4F7', color: '#1A0A0E', outline: 'none',
              }}
            />
            <button type="submit" style={{ background: BG, color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.9rem', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' as const }}>
              Subscribe →
            </button>
          </form>
          <p style={{ fontSize: '0.75rem', color: '#9B6075', marginTop: '0.75rem' }}>
            No spam. Unsubscribe anytime. Sent only when material regulatory changes occur.
          </p>
          <p style={{ fontSize: '0.72rem', color: '#9B6075', marginTop: '0.35rem', lineHeight: 1.6 }}>
            By subscribing, you consent to us using your email only to send these updates, via Formspree as our processor.
            Details and how to withdraw: <Link href="/privacy#data" style={{ color: BG, textDecoration: 'underline' }}>Privacy Policy</Link>.
          </p>
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA */}
      <section style={{ background: BG, padding: 'clamp(4rem, 8vw, 6rem) 2rem', textAlign: 'center' as const }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', marginBottom: '1rem' }}>Start with a Conversation.</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '500px', margin: '0 auto 2.5rem', fontSize: '1rem', lineHeight: 1.7 }}>
            A 30-minute discovery call is all it takes to identify which practice areas and products are most relevant to your institution.
          </p>
          <Link href="/contact" style={{ display: 'inline-block', background: '#fff', color: BG, padding: '1rem 2.5rem', borderRadius: '4px', fontWeight: 700, fontSize: '1rem', textDecoration: 'none' }}>
            Book a Free 30-Min Discovery Call
          </Link>
        </div>
      </section>
    </>
  )
}
