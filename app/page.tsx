import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <nav className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto">
        <span className="text-2xl font-bold text-indigo-600">💬 HenryChat</span>
        <div className="flex gap-4">
          <Link href="/login" className="text-gray-600 hover:text-gray-900 px-4 py-2">Login</Link>
          <Link href="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Get Started Free</Link>
        </div>
      </nav>

      <section className="text-center py-24 px-8 max-w-4xl mx-auto">
        <h1 className="text-6xl font-extrabold text-gray-900 mb-6">
          Add live chat to your site<br />
          <span className="text-indigo-600">in 60 seconds</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          The affordable Intercom alternative. One line of code. Real-time chat with your visitors. Starting at $9/mo.
        </p>
        <Link href="/signup" className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 inline-block">
          Start Free — No Credit Card Required
        </Link>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-8 grid grid-cols-3 gap-8 text-center">
          {[
            { icon: '⚡', title: 'One Line of Code', desc: 'Paste a script tag and you\'re live. No complex setup.' },
            { icon: '💬', title: 'Real-Time Chat', desc: 'Visitors chat, you reply from your dashboard instantly.' },
            { icon: '💰', title: 'Affordable Pricing', desc: 'Start free. Pro plan at just $9/mo — not $100+.' },
          ].map(f => (
            <div key={f.title} className="p-6 rounded-xl border border-gray-100">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-indigo-50">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Simple, honest pricing</h2>
          <p className="text-gray-600 mb-12">No surprise bills. Cancel anytime.</p>
          <div className="grid grid-cols-3 gap-6">
            {[
              { name: 'Free', price: '$0', features: ['1 widget', '50 chats/mo', 'Email support'] },
              { name: 'Pro', price: '$9/mo', features: ['Unlimited widgets', 'Unlimited chats', 'Priority support', 'API access'], highlight: true },
              { name: 'Growth', price: '$29/mo', features: ['Everything in Pro', 'Multiple agents', 'MCP integration', 'Custom branding'] },
            ].map(p => (
              <div key={p.name} className={`p-8 rounded-2xl ${p.highlight ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200'}`}>
                <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                <div className="text-4xl font-extrabold mb-6">{p.price}</div>
                <ul className="space-y-2 text-sm mb-8">
                  {p.features.map(f => <li key={f}>✓ {f}</li>)}
                </ul>
                <Link href="/signup" className={`block py-2 px-4 rounded-lg text-center font-semibold ${p.highlight ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-gray-500 text-sm">
        © 2026 HenryChat · Built with ❤️ by Henry the Great 🗿
      </footer>
    </main>
  )
}
