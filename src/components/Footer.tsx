'use client'
import Link from 'next/link'
import CookieSettingsButton from '@/components/CookieSettingsButton'

const BG = '#8B1535'

export default function Footer() {
  return (
    <footer style={{ background: BG, borderTop: '1px solid #6B0F28', padding: '4rem 2rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>Gyaan Pravaha</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>BFSI Advisory</div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>Practitioner-grade advisory for Banks, NBFCs, and Small Finance Banks — Mumbai, India.</p>
          </div>

          {/* Services */}
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Services</div>
            {[
              { href: '/services/rbi-compliance', label: 'RBI Regulatory Compliance' },
              { href: '/services/los-lms', label: 'LOS / LMS Technology' },
              { href: '/services/dpdpa', label: 'DPDPA / Data Protection' },
              { href: '/services/credit', label: 'Credit & Institutional' },
              { href: '/services/cic', label: 'CIC Advisory' },
              { href: '/services/training', label: 'Corporate Training' },
            ].map(link => (
              <Link key={link.href} href={link.href} style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.4rem', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)'}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Products */}
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Products</div>
            {[
              { href: '/complianceos', label: 'ComplianceOS' },
              { href: '/riskpulse', label: 'RiskPulse' },
              { href: '/audit', label: 'Audit & Observations' },
              { href: '/regulatory-reports', label: 'Regulatory Reports' },
              { href: '/outsourcing', label: 'Outsourcing Management' },
              { href: '/icaap', label: 'ICAAP' },
              { href: '/learning', label: 'Learning & Certification' },
              { href: '/cic-advisory', label: 'CIC Advisory' },
              { href: '/drip', label: 'DRIP' },
            ].map(link => (
              <Link key={link.href} href={link.href} style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.35rem', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)'}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Quick Links</div>
            {[
              { href: '/about', label: 'About Us' },
              { href: '/insights', label: 'Insights' },
              { href: '/case-studies', label: 'Case Studies' },
              { href: '/contact', label: 'Book a Demo' },
            ].map(link => (
              <Link key={link.href} href={link.href} style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.4rem', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)'}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Contact</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 2 }}>
              <a href="tel:+919833823262" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', display: 'block' }}>+91-9833823262</a>
              <a href="mailto:suresh@gyaanpravaha.com" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', display: 'block', fontSize: '0.8rem' }}>suresh@gyaanpravaha.com</a>
              <a href="https://linkedin.com/in/sureshchelikani" target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'none', display: 'block' }}>LinkedIn ↗</a>
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>© {new Date().getFullYear()} Gyaan Pravaha — A brand of Thornley Advisory Services Private Limited. CIN: U70200MH2026PTC468366. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {['/privacy', '/terms'].map(href => (
              <Link key={href} href={href} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
                {href === '/privacy' ? 'Privacy Policy' : 'Terms'}
              </Link>
            ))}
            <Link href="/privacy#grievance" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>Grievance Officer</Link>
            <CookieSettingsButton style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)' }} />
          </div>
        </div>
      </div>
    </footer>
  )
}
