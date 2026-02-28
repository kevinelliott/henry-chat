'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Conversation = {
  id: string
  visitor_name: string | null
  visitor_email: string | null
  status: string
  unread_count: number
  created_at: string
  updated_at: string
  widgets: { name: string } | null
}

export default function DashboardPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else loadConversations()
    })
  }, [])

  async function loadConversations() {
    const { data } = await supabase
      .from('conversations')
      .select('*, widgets(name)')
      .order('updated_at', { ascending: false })
    setConversations(data || [])
    setLoading(false)
  }

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="text-xl font-bold text-indigo-600">💬 HenryChat</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/dashboard/widgets" className="text-gray-600 hover:text-gray-900">Widgets</Link>
          <Link href="/dashboard/settings" className="text-gray-600 hover:text-gray-900">Settings</Link>
          <button onClick={signOut} className="text-red-600 hover:text-red-700">Sign Out</button>
        </div>
      </nav>
      <main className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Inbox</h1>
          <span className="text-sm text-gray-500">{conversations.length} conversations</span>
        </div>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : conversations.length === 0 ? (
          <div className="bg-white rounded-xl border p-12 text-center">
            <p className="text-2xl mb-2">📭</p>
            <p className="text-gray-600 mb-4">No conversations yet</p>
            <Link href="/dashboard/widgets/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">Create your first widget</Link>
          </div>
        ) : (
          <div className="space-y-2">
            {conversations.map(conv => (
              <Link key={conv.id} href={`/dashboard/conversations/${conv.id}`}
                className="block bg-white rounded-xl border p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold">{conv.visitor_name || 'Anonymous Visitor'}</span>
                    {conv.visitor_email && <span className="text-gray-500 text-sm ml-2">({conv.visitor_email})</span>}
                    <span className="text-xs text-gray-400 ml-3">via {conv.widgets?.name || 'widget'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {conv.unread_count > 0 && (
                      <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">{conv.unread_count}</span>
                    )}
                    <span className={`text-xs px-2 py-1 rounded-full ${conv.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {conv.status}
                    </span>
                    <span className="text-xs text-gray-400">{new Date(conv.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
