import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// MCP endpoint — 4 tools: list_conversations, get_conversation, send_message, close_conversation
export async function POST(req: NextRequest) {
  const body = await req.json()
  const { tool, parameters, user_id } = body

  if (!user_id) return NextResponse.json({ error: 'user_id required' }, { status: 400 })

  if (tool === 'list_conversations') {
    const { data } = await supabaseAdmin
      .from('conversations')
      .select('*, widgets!inner(user_id,name)')
      .eq('widgets.user_id', user_id)
      .order('updated_at', { ascending: false })
      .limit(parameters?.limit || 20)
    return NextResponse.json({ result: data })
  }

  if (tool === 'get_conversation') {
    const { conversation_id } = parameters
    const [{ data: conv }, { data: msgs }] = await Promise.all([
      supabaseAdmin.from('conversations').select('*').eq('id', conversation_id).single(),
      supabaseAdmin.from('messages').select('*').eq('conversation_id', conversation_id).order('created_at'),
    ])
    return NextResponse.json({ result: { conversation: conv, messages: msgs } })
  }

  if (tool === 'send_message') {
    const { conversation_id, content } = parameters
    const { data } = await supabaseAdmin.from('messages').insert({ conversation_id, sender: 'agent', content }).select().single()
    await supabaseAdmin.from('conversations').update({ updated_at: new Date().toISOString() }).eq('id', conversation_id)
    return NextResponse.json({ result: data })
  }

  if (tool === 'close_conversation') {
    const { conversation_id } = parameters
    await supabaseAdmin.from('conversations').update({ status: 'closed' }).eq('id', conversation_id)
    return NextResponse.json({ result: { ok: true } })
  }

  return NextResponse.json({
    tools: ['list_conversations', 'get_conversation', 'send_message', 'close_conversation'],
    description: 'HenryChat MCP endpoint for AI agent integrations'
  })
}

export async function GET() {
  return NextResponse.json({
    tools: [
      { name: 'list_conversations', description: 'List all conversations', parameters: { user_id: 'string', limit: 'number?' } },
      { name: 'get_conversation', description: 'Get conversation with messages', parameters: { conversation_id: 'string' } },
      { name: 'send_message', description: 'Send a message as agent', parameters: { conversation_id: 'string', content: 'string' } },
      { name: 'close_conversation', description: 'Close a conversation', parameters: { conversation_id: 'string' } },
    ]
  })
}
