import Link from 'next/link'

export default function Features() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="font-bold text-xl">🗨️ HenryChat</Link>
        <span className="text-gray-300">·</span>
        <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-900">Pricing</Link>
        <Link href="/docs" className="text-sm text-gray-500 hover:text-gray-900">Docs</Link>
        <div className="ml-auto">
          <Link href="/dashboard" className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700">
            Get Started
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 pt-16 pb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Everything you need to chat with customers</h1>
        <p className="text-gray-500 text-lg">No bloat. No CRM upsells. Just fast, reliable live chat.</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {[
            { icon: '🫧', title: 'Chat Bubble Widget', desc: 'Self-contained vanilla JS. Drop one script tag. No React, no webpack, no dependencies.' },
            { icon: '📥', title: 'Agent Inbox', desc: 'All conversations in one place. Reply, resolve, reopen. Unread badges keep you on top.' },
            { icon: '⚡', title: 'Real-time Messages', desc: 'Powered by Supabase Realtime. Messages appear the instant they are sent.' },
            { icon: '🏷️', title: 'Visitor ID', desc: 'Capture visitor email and name. Know exactly who you are talking to.' },
            { icon: '🤖', title: 'Canned Responses', desc: 'Save frequently used replies. Answer common questions with one click.' },
            { icon: '📧', title: 'Email Fallback', desc: 'Visitor left before you replied? Auto-send the transcript to their email.' },
            { icon: '🔗', title: 'Embed Snippet', desc: 'One script tag. Works on any site: Webflow, WordPress, Shopify, plain HTML.' },
            { icon: '🔑', title: 'API Access', desc: 'Full REST API. Build custom integrations, Zapier hooks, CRM syncs.' },
            { icon: '📊', title: 'Dashboard Stats', desc: 'Open chats, resolved today, avg response time. All on one screen.' },
          ].map(f => (
            <div key={f.title} className="bg-white rounded-xl p-5 border border-gray-200">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-semibold mb-1">{f.title}</div>
              <div className="text-sm text-gray-500">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16 text-center border-t border-gray-100">
        <h2 className="text-2xl font-bold mb-4">Ready to start?</h2>
        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700">
            Start for free →
          </Link>
          <Link href="/pricing" className="border border-gray-200 px-8 py-3 rounded-xl font-semibold hover:border-gray-400">
            View pricing
          </Link>
        </div>
      </div>
    </div>
  )
}
