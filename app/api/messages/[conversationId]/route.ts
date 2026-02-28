import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { headers: CORS })
}

export async function GET(req: NextRequest, { params }: { params: { conversationId: string } }) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token')
  const after = searchParams.get('after')

  const { data: conv } = await supabaseAdmin
    .from('conversations')
    .select('id, visitor_token')
    .eq('id', params.conversationId)
    .single()

  if (!conv || conv.visitor_token !== token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })
  }

  let query = supabaseAdmin
    .from('messages')
    .select('*')
    .eq('conversation_id', params.conversationId)
    .order('created_at')

  if (after) query = query.gt('id', after)

  const { data: messages } = await query
  return NextResponse.json({ messages: messages || [] }, { headers: CORS })
}
