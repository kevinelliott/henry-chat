import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { headers: CORS })
}

export async function POST(req: NextRequest) {
  const body = await req.json()

  // Init: create conversation
  if (body.init) {
    const { widget_key, visitor_name, visitor_email } = body
    const { data: widget } = await supabaseAdmin.from('widgets').select('id').eq('widget_key', widget_key).single()
    if (!widget) return NextResponse.json({ error: 'Widget not found' }, { status: 404, headers: CORS })

    const { data: conv } = await supabaseAdmin.from('conversations').insert({
      widget_id: widget.id, visitor_name, visitor_email
    }).select().single()

    return NextResponse.json({ conversation_id: conv.id, visitor_token: conv.visitor_token }, { headers: CORS })
  }

  // Send message
  const { conversation_id, visitor_token, content, sender = 'visitor' } = body
  if (!conversation_id || !content) return NextResponse.json({ error: 'Missing fields' }, { status: 400, headers: CORS })

  // Verify token
  const { data: conv } = await supabaseAdmin.from('conversations').select('id, visitor_token').eq('id', conversation_id).single()
  if (!conv || conv.visitor_token !== visitor_token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })

  const { data: msg } = await supabaseAdmin.from('messages').insert({ conversation_id, sender, content }).select().single()
  await supabaseAdmin.from('conversations').update({
    updated_at: new Date().toISOString(),
    unread_count: supabaseAdmin.rpc('increment', { x: 1 }) as any
  }).eq('id', conversation_id)

  return NextResponse.json({ message: msg }, { headers: CORS })
}
