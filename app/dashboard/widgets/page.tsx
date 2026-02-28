'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Widget = { id: string; name: string; domain: string | null; widget_key: string; color: string; enabled: boolean; created_at: string }

export default function WidgetsPage() {
  const [widgets, setWidgets] = useState<Widget[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else load()
    })
  }, [])

  async function load() {
    const { data } = await supabase.from('widgets').select('*').order('created_at')
    setWidgets(data || [])
    setLoading(false)
  }

  async function deleteWidget(id: string) {
    if (!confirm('Delete this widget? All conversations will be lost.')) return
    await supabase.from('widgets').delete().eq('id', id)
    setWidgets(prev => prev.filter(w => w.id !== id))
  }

  const embedCode = (key: string) =>
    `<script src="${typeof window !== 'undefined' ? window.location.origin : 'https://henrychat.app'}/api/embed/${key}.js"></script>`

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900">← Dashboard</Link>
        <span className="font-semibold">Widgets</span>
      </nav>
      <main className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Your Widgets</h1>
          <Link href="/dashboard/widgets/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">+ New Widget</Link>
        </div>
        {loading ? <p>Loading...</p> : widgets.length === 0 ? (
          <div className="bg-white rounded-xl border p-12 text-center">
            <p className="text-gray-600 mb-4">No widgets yet</p>
            <Link href="/dashboard/widgets/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">Create Widget</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {widgets.map(w => (
              <div key={w.id} className="bg-white rounded-xl border p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ background: w.color }} />
                      <h3 className="font-semibold">{w.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${w.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {w.enabled ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                    {w.domain && <p className="text-sm text-gray-500 mt-1">{w.domain}</p>}
                  </div>
                  <button onClick={() => deleteWidget(w.id)} className="text-red-500 text-sm hover:text-red-700">Delete</button>
                </div>
                <div className="mt-4 bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Embed code:</p>
                  <code className="text-xs text-gray-700 break-all">{embedCode(w.widget_key)}</code>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
