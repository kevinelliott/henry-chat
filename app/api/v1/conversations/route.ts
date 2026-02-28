import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

async function getUserFromBearer(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  const token = auth.replace('Bearer ', '').trim()
  if (!token) return null
  const { data } = await supabaseAdmin.auth.getUser(token)
  return data.user
}

export async function GET(req: NextRequest) {
  const user = await getUserFromBearer(req)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data } = await supabaseAdmin
    .from('conversations')
    .select('*, widgets!inner(user_id)')
    .eq('widgets.user_id', user.id)
    .order('updated_at', { ascending: false })

  return NextResponse.json({ conversations: data || [] })
}

export async function POST(req: NextRequest) {
  const user = await getUserFromBearer(req)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { widget_id, visitor_name, visitor_email } = body

  // Verify widget belongs to user
  const { data: widget } = await supabaseAdmin.from('widgets').select('id').eq('id', widget_id).eq('user_id', user.id).single()
  if (!widget) return NextResponse.json({ error: 'Widget not found' }, { status: 404 })

  const { data } = await supabaseAdmin.from('conversations').insert({ widget_id, visitor_name, visitor_email }).select().single()
  return NextResponse.json({ conversation: data }, { status: 201 })
}
