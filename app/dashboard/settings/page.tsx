'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Profile = { id: string; full_name: string | null; email: string | null; plan: string }

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/login'); return }
      const { data: p } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
      if (p) { setProfile(p); setName(p.full_name || '') }
    })
  }, [])

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await supabase.from('profiles').update({ full_name: name }).eq('id', profile!.id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  async function upgradeToPro() {
    const res = await fetch('/api/stripe/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: 'pro' }) })
    const { url } = await res.json()
    if (url) window.location.href = url
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900">← Dashboard</Link>
        <span className="font-semibold">Settings</span>
      </nav>
      <main className="max-w-xl mx-auto p-8 space-y-6">
        <h1 className="text-2xl font-bold">Settings</h1>

        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-4">Profile</h2>
          <form onSubmit={saveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input value={name} onChange={e=>setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input value={profile?.email || ''} disabled
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 bg-gray-50 text-gray-500" />
            </div>
            <button type="submit" disabled={saving}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50">
              {saved ? '✓ Saved!' : saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-2">Plan</h2>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-semibold capitalize">{profile?.plan || 'free'}</span>
              {profile?.plan === 'free' && <p className="text-sm text-gray-500">1 widget, 50 chats/mo</p>}
            </div>
            {profile?.plan === 'free' && (
              <button onClick={upgradeToPro}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700">
                Upgrade to Pro — $9/mo
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-2">API Key</h2>
          <p className="text-sm text-gray-600 mb-3">Use this to authenticate REST API requests.</p>
          <code className="block bg-gray-50 rounded-lg p-3 text-sm break-all text-gray-700">{profile?.id || 'Loading...'}</code>
          <p className="text-xs text-gray-400 mt-2">Use as Bearer token in Authorization header</p>
        </div>
      </main>
    </div>
  )
}
