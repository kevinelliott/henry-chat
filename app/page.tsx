import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🗨️</span>
          <span className="font-bold text-xl text-gray-900">HenryChat</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/features" className="text-sm text-gray-600 hover:text-gray-900">Features</Link>
          <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</Link>
          <Link href="/docs" className="text-sm text-gray-600 hover:text-gray-900">Docs</Link>
          <Link href="/dashboard" className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm px-3 py-1 rounded-full mb-6">
          <span>💬</span>
          <span>$9/mo · No enterprise tax · No lock-in</span>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Add live chat to your site in 60 seconds
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Drop one script tag. A chat bubble appears bottom-right. Agents reply from your dashboard.
          Intercom charges $74/mo. Drift charges $400/mo. We charge $9.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 text-lg">
            Start for free →
          </Link>
          <Link href="/pricing" className="text-gray-600 hover:text-gray-900 font-medium">
            See pricing
          </Link>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Up and running in 3 steps</h2>
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { step: '1', icon: '📋', title: 'Sign up', desc: 'Create your account. Takes 30 seconds. No credit card required.' },
            { step: '2', icon: '🔗', title: 'Add the snippet', desc: "Copy one script tag into your site's <head>. Works everywhere." },
            { step: '3', icon: '💬', title: 'Start chatting', desc: 'Visitors click the bubble. You reply from the inbox. Done.' },
          ].map(s => (
            <div key={s.step} className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-2">Step {s.step}</div>
              <div className="font-semibold mb-2">{s.title}</div>
              <div className="text-sm text-gray-500">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Social proof */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { value: '1,200+', label: 'Chats handled' },
            { value: '< 60 sec', label: 'Average setup time' },
            { value: '$65/mo', label: 'Avg savings vs Intercom' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl font-bold text-indigo-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features strip */}
      <div className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Everything you need to support customers</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
            {[
              { icon: '🫧', title: 'Chat bubble widget', desc: 'Self-contained JS. No React, no deps. Drop in any site.' },
              { icon: '📥', title: 'Agent inbox', desc: 'See all open conversations. Reply inline. Mark resolved.' },
              { icon: '🏷️', title: 'Visitor identification', desc: 'Know who you\'re talking to. Email, name, custom data.' },
              { icon: '⚡', title: 'Real-time messages', desc: 'Powered by Supabase Realtime. Messages appear instantly.' },
              { icon: '🤖', title: 'Canned responses', desc: 'Save common replies. Answer faster with one click.' },
              { icon: '📧', title: 'Email fallback', desc: 'Missed a chat? Auto-send transcript to visitor email.' },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-xl p-5 border border-gray-200">
                <div className="text-2xl mb-3">{f.icon}</div>
                <div className="font-semibold mb-1">{f.title}</div>
                <div className="text-sm text-gray-500">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">The math is easy</h2>
        <p className="text-gray-500 text-center mb-10">Same live chat. A fraction of the price.</p>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Tool</th>
                <th className="text-center px-4 py-3 font-medium">Price</th>
                <th className="text-center px-4 py-3 font-medium">Chat Widget</th>
                <th className="text-center px-4 py-3 font-medium">Inbox</th>
                <th className="text-center px-4 py-3 font-medium">API</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'HenryChat', price: '$9/mo', widget: '✅', inbox: '✅', api: '✅', highlight: true },
                { name: 'Intercom', price: '$74/mo', widget: '✅', inbox: '✅', api: '✅', highlight: false },
                { name: 'Drift', price: '$400/mo', widget: '✅', inbox: '✅', api: '✅', highlight: false },
                { name: 'Crisp', price: '$25/mo', widget: '✅', inbox: '✅', api: '✅', highlight: false },
              ].map((c, i) => (
                <tr key={c.name} className={`border-t border-gray-100 ${i === 0 ? 'bg-indigo-50 font-semibold' : ''}`}>
                  <td className="px-4 py-3">{c.name} {i === 0 && '🏆'}</td>
                  <td className="px-4 py-3 text-center">{c.price}</td>
                  <td className="px-4 py-3 text-center">{c.widget}</td>
                  <td className="px-4 py-3 text-center">{c.inbox}</td>
                  <td className="px-4 py-3 text-center">{c.api}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing CTA */}
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Simple, honest pricing</h2>
        <p className="text-gray-500 mb-8">Free plan, no credit card. Upgrade when you&apos;re ready.</p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700">
            Start free →
          </Link>
          <Link href="/pricing" className="border border-gray-200 px-8 py-3 rounded-xl font-semibold hover:border-gray-400">
            View pricing
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        <p>🗨️ HenryChat · Built by Henry the Great 🗿 ·
          <Link href="/docs" className="hover:text-gray-600 ml-1">API Docs</Link> ·
          <Link href="/pricing" className="hover:text-gray-600 ml-1">Pricing</Link>
        </p>
      </footer>
    </div>
  )
}
