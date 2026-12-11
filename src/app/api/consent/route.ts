import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { checkRateLimit } from '@/lib/security'

// Consent log — lets us demonstrate what each visitor agreed to and when
// (DPDP Act s.6(10): burden of proof is on the Data Fiduciary).
// Stores NO IP address and NO user-agent: only a random id, the choices, version and timestamp.
// Requires table `consent_log` — see supabase/consent_log.sql.

const UUID = /^[0-9a-zA-Z-]{8,64}$/
const ACTIONS = new Set(['accept_all', 'reject_all', 'custom'])

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  if (!checkRateLimit(ip, 30, 3600000)) {
    return NextResponse.json({ ok: false }, { status: 429 })
  }

  try {
    const b = await req.json()
    if (
      typeof b?.id !== 'string' || !UUID.test(b.id) ||
      typeof b?.v !== 'string' || b.v.length > 20 ||
      typeof b?.a !== 'boolean' || typeof b?.m !== 'boolean' ||
      !ACTIONS.has(b?.action)
    ) {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (url && key) {
      const supabase = createClient(url, key)
      const { error } = await supabase.from('consent_log').insert({
        consent_id: b.id,
        version: b.v,
        analytics: b.a,
        marketing: b.m,
        action: b.action,
        page: typeof b.path === 'string' ? b.path.slice(0, 200) : null,
      })
      if (error) console.error('consent_log insert error:', JSON.stringify(error))
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
}
