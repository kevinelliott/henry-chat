import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ siteId: string }> }
) {
  const { siteId } = await params
  const { body, visitorEmail, visitorName } = await req.json().catch(() => ({}))

  const supabase = getSupabase()
  if (!supabase) {
    // Demo mode
    return NextResponse.json({ convId: 'demo-' + Date.now(), demo: true })
  }

  const visitorId = 'v_' + Math.random().toString(36).slice(2)

  const { data: conv, error } = await supabase
    .from('conversations')
    .insert({
      site_id: siteId,
      visitor_id: visitorId,
      visitor_email: visitorEmail || null,
      status: 'open',
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  if (body) {
    await supabase.from('messages').insert({
      conversation_id: conv.id,
      sender: 'visitor',
      body,
    })
  }

  return NextResponse.json({ convId: conv.id }, {
    headers: { 'Access-Control-Allow-Origin': '*' }
  })
}

export async function OPTIONS() {
  return new NextResponse(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
