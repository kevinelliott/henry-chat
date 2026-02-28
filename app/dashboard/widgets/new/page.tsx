'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewWidgetPage() {
  const [name, setName] = useState('')
  const [domain, setDomain] = useState('')
  const [color, setColor] = useState('#6366f1')
  const [welcome, setWelcome] = useState('Hi! How can we help?')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }
    const { error } = await supabase.from('widgets').insert({
      user_id: user.id, name, domain: domain || null,
      color, welcome_message: welcome
    })
    if (error) { setError(error.message); setLoading(false) }
    else router.push('/dashboard/widgets')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard/widgets" className="text-gray-500 hover:text-gray-900">← Widgets</Link>
        <span className="font-semibold">New Widget</span>
      </nav>
      <main className="max-w-xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Create a new widget</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Widget Name *</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. My Website" required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Domain (optional)</label>
            <input value={domain} onChange={e=>setDomain(e.target.value)} placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={color} onChange={e=>setColor(e.target.value)}
                className="w-12 h-10 rounded cursor-pointer border border-gray-300" />
              <span className="text-sm text-gray-600">{color}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Welcome Message</label>
            <input value={welcome} onChange={e=>setWelcome(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50">
            {loading ? 'Creating...' : 'Create Widget'}
          </button>
        </form>
      </main>
    </div>
  )
}
