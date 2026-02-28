import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ siteId: string; convId: string }> }
) {
  const { convId } = await params

  if (convId.startsWith('demo-')) {
    return NextResponse.json({ messages: [] }, { headers: CORS })
  }

  const supabase = getSupabase()
  if (!supabase) return NextResponse.json({ messages: [] }, { headers: CORS })

  const { data } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', convId)
    .order('created_at', { ascending: true })

  return NextResponse.json({ messages: data || [] }, { headers: CORS })
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ siteId: string; convId: string }> }
) {
  const { convId } = await params
  const { body, sender = 'visitor' } = await req.json().catch(() => ({}))

  if (!body) return NextResponse.json({ error: 'body required' }, { status: 400, headers: CORS })
  if (convId.startsWith('demo-')) {
    return NextResponse.json({ ok: true }, { headers: CORS })
  }

  const supabase = getSupabase()
  if (!supabase) return NextResponse.json({ ok: true }, { headers: CORS })

  await supabase.from('messages').insert({ conversation_id: convId, sender, body })

  return NextResponse.json({ ok: true }, { headers: CORS })
}

export async function OPTIONS() {
  return new NextResponse(null, { headers: CORS })
}
