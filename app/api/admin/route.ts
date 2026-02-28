import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'henry_admin_2026'

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  if (secret !== ADMIN_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    return NextResponse.json({
      demo: true,
      users: 0,
      conversations: 0,
      messages: 0,
      sites: 0,
    })
  }

  const supabase = createClient(url, key)
  const [users, conversations, messages, sites] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('conversations').select('*', { count: 'exact', head: true }),
    supabase.from('messages').select('*', { count: 'exact', head: true }),
    supabase.from('sites').select('*', { count: 'exact', head: true }),
  ])

  return NextResponse.json({
    users: users.count || 0,
    conversations: conversations.count || 0,
    messages: messages.count || 0,
    sites: sites.count || 0,
    timestamp: new Date().toISOString(),
  })
}
