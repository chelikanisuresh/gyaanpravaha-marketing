import type { Metadata } from 'next'
import Link from 'next/link'
import CookieSettingsButton from '@/components/CookieSettingsButton'

export const metadata: Metadata = {
  title: 'Privacy Policy — Gyaan Pravaha',
  description: 'Privacy notice for gyaanpravaha.com under the Digital Personal Data Protection Act, 2023: what we collect, why, your rights, and how to reach our Grievance Officer.',
  robots: { index: false },
}

const BG = '#8B1535'
const LAST_UPDATED = '11 December 2026'

// Single source of truth for the Grievance Officer — update here and it flows through the page.
const OFFICER = {
  name: 'Chelikani Veera Venkata Suresh Babu',
  role: 'Founder & Grievance Officer',
  email: 'suresh@gyaanpravaha.com',
  phone: '+91-9833823262',
  place: 'Thane, Maharashtra, India',
}

const h2: React.CSSProperties = { fontFamily: "'Cormorant Garamond', serif", fontSize: '1.45rem', color: '#1A0A0E', margin: '0 0 0.6rem', fontWeight: 600 }
const p: React.CSSProperties = { color: '#6B3045', lineHeight: 1.85, fontSize: '0.95rem', margin: '0 0 0.75rem' }
const li: React.CSSProperties = { marginBottom: '0.4rem' }
const th: React.CSSProperties = { textAlign: 'left', padding: '0.6rem 0.75rem', background: '#F0D9E0', color: '#1A0A0E', fontSize: '0.78rem', fontWeight: 700, borderBottom: '1px solid #E8C5D0', verticalAlign: 'top' }
const td: React.CSSProperties = { padding: '0.6rem 0.75rem', color: '#6B3045', fontSize: '0.85rem', lineHeight: 1.6, borderBottom: '1px solid #E8C5D0', verticalAlign: 'top' }
const sec: React.CSSProperties = { marginBottom: '2.5rem', scrollMarginTop: '5rem' }

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: 'auto', margin: '0.5rem 0 0.75rem' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #E8C5D0', minWidth: '560px' }}>
        <thead><tr>{head.map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ ...td, ...(j === 0 ? { fontWeight: 600, color: '#1A0A0E' } : {}) }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export default function PrivacyPage() {
  const mail = (subject: string) => `mailto:${OFFICER.email}?subject=${encodeURIComponent(subject)}`
  return (
    <>
      <section style={{ background: BG, padding: 'clamp(4rem, 6vw, 6rem) 2rem' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.75rem' }}>Legal</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '0.75rem' }}>Privacy Policy</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0 }}>
            Privacy notice under the Digital Personal Data Protection Act, 2023 &middot; Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 2rem', background: '#FDF4F7' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>

          <div style={sec} id="who">
            <h2 style={h2}>1. Who we are</h2>
            <p style={p}>
              This website, gyaanpravaha.com, is operated by <strong>Thornley Advisory Services Private Limited</strong> (CIN U70200MH2026PTC468366),
              trading as Gyaan Pravaha, {OFFICER.place}. For the purposes of the Digital Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;)
              and the DPDP Rules, 2025, we are the <strong>Data Fiduciary</strong>: we decide why and how your personal data is processed.
              You, the individual the data relates to, are the <strong>Data Principal</strong>.
            </p>
            <p style={p}>
              This notice covers this marketing website. Institutional users of the ComplianceOS and Learning platforms are also bound by the
              separate agreements and data processing terms that apply to those platforms.
            </p>
          </div>

          <div style={sec} id="data">
            <h2 style={h2}>2. What personal data we collect, and why</h2>
            <p style={p}>We collect only what is listed below, each for the specific purpose stated. We do not sell personal data and do not use it for advertising.</p>
            <Table
              head={['Data', 'Specific purpose', 'When / basis']}
              rows={[
                ['Discovery-call form: name, institution, work email, phone number, practice area (optional), message (optional)',
                  'To respond to your enquiry, confirm and hold a discovery call, and send you an acknowledgement email.',
                  'Only when you submit the form. Your consent, given by submitting it.'],
                ['Newsletter form: email address',
                  'To send you analysis of material RBI circulars and amendments.',
                  'Only when you subscribe. Your consent, given by subscribing. Unsubscribe at any time.'],
                ['Analytics data: pages viewed, time on site, referring page, device and browser type, approximate location derived from IP address, and a cookie identifier',
                  'To understand how the site is used so we can improve it.',
                  'Only if you accept Analytics cookies in the cookie banner. Your consent.'],
                ['Cookie-consent record: a random consent ID, your choices, notice version and timestamp (no IP address or device details)',
                  'To remember your choice and to be able to demonstrate what you agreed to and when.',
                  'When you make a choice in the cookie banner. Necessary for operating the consent mechanism.'],
                ['IP address and basic request data',
                  'Transiently processed for security and to limit abuse of our contact form (rate limiting).',
                  'Automatically, when you use the site. Not used for profiling.'],
              ]}
            />
            <p style={p}>
              Our website is addressed to business and institutional users. It is not directed at children and we do not knowingly collect personal data of anyone under 18.
            </p>
          </div>

          <div style={sec} id="cookies">
            <h2 style={h2}>3. Cookies</h2>
            <p style={p}>
              <strong>Before you make a choice, we set no cookies and no analytics code runs.</strong> The banner lets you accept or reject
              non-essential cookies with equal ease. Rejecting works: no analytics or marketing tools load.
            </p>
            <Table
              head={['Cookie', 'Category', 'Purpose', 'Lifetime']}
              rows={[
                ['gp_consent', 'Strictly necessary (first-party)', 'Stores your cookie choice so we do not ask on every page.', '12 months'],
                ['_ga', 'Analytics (Google), only with consent', 'Distinguishes visitors to produce aggregate usage statistics.', 'Up to 13 months'],
                ['_ga_J14YW1SK3D', 'Analytics (Google), only with consent', 'Maintains session state for Google Analytics 4.', 'Up to 13 months'],
              ]}
            />
            <p style={p}>
              We currently run no advertising or marketing cookies. The &ldquo;Marketing&rdquo; switch in the banner remains off unless you turn it on.
              All cookies we control are set with the <code>Secure</code> and <code>SameSite=Lax</code> attributes.
            </p>
          </div>

          <div style={sec} id="withdraw">
            <h2 style={h2}>4. Giving and withdrawing consent</h2>
            <p style={p}>
              Consent is always optional and specific to the purpose above. You can withdraw it as easily as you gave it:
            </p>
            <ul style={{ ...p, paddingLeft: '1.25rem' }}>
              <li style={li}>
                <strong>Cookies and analytics:</strong> click <CookieSettingsButton style={{ color: BG, fontWeight: 700, textDecoration: 'underline' }}>Cookie Settings</CookieSettingsButton>{' '}
                here or in the footer of any page, and switch Analytics off or choose &ldquo;Reject all&rdquo;. Analytics stops immediately and the analytics cookies are removed.
              </li>
              <li style={li}>
                <strong>Enquiry or newsletter data:</strong> email the Grievance Officer at{' '}
                <a href={mail('DPDP Request - Withdraw consent')} style={{ color: BG }}>{OFFICER.email}</a> with the subject &ldquo;Withdraw consent&rdquo;. Newsletter emails also carry an unsubscribe route.
              </li>
            </ul>
            <p style={p}>
              Withdrawal does not affect processing that happened lawfully before you withdrew. After withdrawal we stop the processing and erase the related
              personal data, unless the law requires us to keep it.
            </p>
          </div>

          <div style={sec} id="processors">
            <h2 style={h2}>5. Who processes your data on our behalf</h2>
            <p style={p}>
              We use the service providers below as <strong>Data Processors</strong>. They may process your personal data only on our instructions and for the purposes in this notice.
            </p>
            <Table
              head={['Processor', 'What for', 'Data involved', 'Location']}
              rows={[
                ['Google LLC (Google Analytics 4, Google Tag infrastructure)', 'Website analytics, only after you accept Analytics cookies', 'Cookie identifiers, IP-derived approximate location, device and page-view data', 'United States and other countries where Google operates'],
                ['Resend', 'Sending the enquiry notification and acknowledgement emails', 'Name, email, institution, phone, message', 'United States'],
                ['Supabase', 'Database that stores your enquiry and the cookie-consent log', 'Enquiry details; consent record', 'Japan (Tokyo)'],
                ['Formspree', 'Receiving newsletter sign-ups', 'Email address', 'United States'],
                ['Vercel Inc.', 'Hosting and delivering the website', 'IP address and request data', 'United States, served through a global edge network'],
              ]}
            />
            <p style={p}>We do not share your personal data with anyone else, except where the law requires us to disclose it to a court, regulator or other authority.</p>
          </div>

          <div style={sec} id="transfers">
            <h2 style={h2}>6. Transfers outside India</h2>
            <p style={p}>
              Some of the processors above store or process data outside India: mainly in the United States, and in Japan for our enquiry database. Section 16 of the DPDP Act permits transfers to any
              country the Central Government has not restricted, and no country is restricted at the date of this notice. When you accept Analytics cookies, your IP address
              and browser details are sent to Google for that purpose. If you reject them, nothing is sent to Google.
            </p>
          </div>

          <div style={sec} id="retention">
            <h2 style={h2}>7. How long we keep data</h2>
            <ul style={{ ...p, paddingLeft: '1.25rem' }}>
              <li style={li}><strong>Enquiry details:</strong> for as long as needed to handle your enquiry and any resulting engagement, then erased unless the law requires us to retain them.</li>
              <li style={li}><strong>Newsletter email:</strong> until you unsubscribe or withdraw consent.</li>
              <li style={li}><strong>Analytics cookies and data:</strong> cookies expire within 13 months; we do not keep analytics data longer than needed for the stated purpose.</li>
              <li style={li}><strong>Consent records:</strong> for as long as needed to demonstrate what you agreed to.</li>
            </ul>
          </div>

          <div style={sec} id="security">
            <h2 style={h2}>8. How we protect your data</h2>
            <p style={p}>
              The site is served only over HTTPS with HSTS, and uses a Content Security Policy and other browser security headers. Enquiry data is held in an
              access-controlled database, and form submissions are rate-limited and validated on the server. No system is perfectly secure; if a personal data breach affects you,
              we will notify you and the Data Protection Board of India as the law requires.
            </p>
          </div>

          <div style={sec} id="rights">
            <h2 style={h2}>9. Your rights under the DPDP Act, 2023</h2>
            <p style={p}>As a Data Principal you have the following rights. To use any of them, email the Grievance Officer with the subject line shown; we will verify your identity and aim to reply within 30 days.</p>
            <Table
              head={['Right', 'What it means', 'How to exercise it']}
              rows={[
                ['Access (Section 11)', 'A summary of the personal data we hold about you, what we do with it, and who it has been shared with.', `Email ${OFFICER.email}. Subject: "DPDP Request - Access"`],
                ['Correction, completion, updating and erasure (Section 12)', 'Ask us to correct inaccurate data, complete or update it, or erase it when you withdraw consent or the purpose has been served.', `Email ${OFFICER.email}. Subject: "DPDP Request - Correction" or "DPDP Request - Erasure"`],
                ['Grievance redressal (Section 13)', 'Raise any complaint about how we handle your data, or about the exercise of your rights.', `Contact the Grievance Officer in Section 10 below. Subject: "DPDP Grievance"`],
                ['Nomination (Section 14)', 'Nominate another person to exercise your rights if you die or become incapacitated.', `Email ${OFFICER.email}. Subject: "DPDP Request - Nomination", naming the nominee and how to reach them`],
                ['Withdraw consent (Section 6)', 'Withdraw any consent you have given, as easily as you gave it.', 'See Section 4 above (Cookie Settings, or email).'],
              ]}
            />
            <p style={p}>
              In return, the Act asks Data Principals to give accurate information, not to impersonate anyone, and not to file false or frivolous complaints (Section 15).
            </p>
          </div>

          <div style={{ ...sec, background: '#fff', border: `2px solid ${BG}`, borderRadius: '8px', padding: '1.5rem' }} id="grievance">
            <h2 style={h2}>10. Grievance Officer</h2>
            <p style={{ ...p, marginBottom: '0.5rem' }}>
              <strong>Name:</strong> {OFFICER.name}<br />
              <strong>Role:</strong> {OFFICER.role}<br />
              <strong>Email:</strong> <a href={mail('DPDP Grievance')} style={{ color: BG }}>{OFFICER.email}</a><br />
              <strong>Phone:</strong> <a href={`tel:${OFFICER.phone.replace(/-/g, '')}`} style={{ color: BG }}>{OFFICER.phone}</a><br />
              <strong>Address:</strong> Thornley Advisory Services Private Limited, {OFFICER.place}
            </p>
            <p style={{ ...p, marginBottom: 0 }}>
              <strong>Response:</strong> we acknowledge every grievance within 48 hours and aim to resolve it within 30 days. In every case we will respond within 90 days, the outer limit under Rule 14(3) of the DPDP Rules, 2025.
            </p>
          </div>

          <div style={sec} id="board">
            <h2 style={h2}>11. Escalating to the Data Protection Board of India</h2>
            <p style={p}>
              If your grievance is not resolved within the time above, or you are not satisfied with our response, you may complain to the{' '}
              <strong>Data Protection Board of India</strong> under the DPDP Act. The Board hears complaints after you have first used our grievance route, and its filing process is published by the Government of India.
            </p>
          </div>

          <div style={sec} id="changes">
            <h2 style={h2}>12. Changes to this notice</h2>
            <p style={p}>
              If we change what we collect or why, we will update this page and the &ldquo;Last updated&rdquo; date. If the change needs fresh consent, the cookie banner will ask you again.
            </p>
          </div>

          <div style={{ paddingTop: '2rem', borderTop: '1px solid #E8C5D0' }}>
            <Link href="/" style={{ color: BG, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>← Back to Home</Link>
          </div>
        </div>
      </section>
    </>
  )
}
