import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    desc: 'Get started, no credit card',
    features: ['1 site', '20 chats/month', 'Chat widget', 'Agent inbox', 'Email support'],
    cta: 'Start free',
    href: '/dashboard',
    highlight: false,
  },
  {
    name: 'Starter',
    price: '$9/mo',
    desc: 'For growing businesses',
    features: ['3 sites', 'Unlimited chats', 'Chat widget', 'Agent inbox', 'Visitor email capture', 'API access', 'Priority support'],
    cta: 'Start Starter',
    href: '/dashboard',
    highlight: true,
  },
  {
    name: 'Growth',
    price: '$29/mo',
    desc: 'For teams & power users',
    features: ['Unlimited sites', 'Unlimited chats', 'Everything in Starter', 'Canned responses', 'Email fallback', 'Custom branding', 'Webhook notifications', 'Dedicated support'],
    cta: 'Start Growth',
    href: '/dashboard',
    highlight: false,
  },
]

const competitors = [
  { name: 'HenryChat', price: '$9/mo', widget: '✅', inbox: '✅', api: '✅', realtime: '✅' },
  { name: 'Intercom', price: '$74/mo', widget: '✅', inbox: '✅', api: '✅', realtime: '✅' },
  { name: 'Drift', price: '$400/mo', widget: '✅', inbox: '✅', api: '✅', realtime: '✅' },
  { name: 'Crisp', price: '$25/mo', widget: '✅', inbox: '✅', api: '✅', realtime: '✅' },
]

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="font-bold text-xl">🗨️ HenryChat</Link>
        <span className="text-gray-300">·</span>
        <Link href="/features" className="text-sm text-gray-500 hover:text-gray-900">Features</Link>
        <Link href="/docs" className="text-sm text-gray-500 hover:text-gray-900">Docs</Link>
        <div className="ml-auto">
          <Link href="/dashboard" className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700">
            Get Started
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-16 pb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Simple, honest pricing</h1>
        <p className="text-gray-500 text-lg">No enterprise tax. No confusing tiers. Pick a plan, cancel anytime.</p>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-16 grid grid-cols-3 gap-6">
        {tiers.map(tier => (
          <div key={tier.name} className={`rounded-2xl border p-6 ${tier.highlight ? 'border-indigo-500 shadow-lg shadow-indigo-100' : 'border-gray-200'}`}>
            {tier.highlight && <div className="text-xs bg-indigo-600 text-white px-2 py-1 rounded-full inline-block mb-3">Most Popular</div>}
            <div className="font-bold text-xl mb-1">{tier.name}</div>
            <div className="text-3xl font-bold mb-1">{tier.price}</div>
            <div className="text-sm text-gray-500 mb-5">{tier.desc}</div>
            <ul className="space-y-2 mb-6">
              {tier.features.map(f => (
                <li key={f} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">✓</span>{f}
                </li>
              ))}
            </ul>
            <Link href={tier.href} className={`block text-center py-2 rounded-xl font-semibold text-sm ${tier.highlight ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border border-gray-200 hover:border-gray-400'}`}>
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* Comparison */}
      <div className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-center mb-8">How we compare</h2>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Tool</th>
                <th className="text-center px-4 py-3 font-medium">Price</th>
                <th className="text-center px-4 py-3 font-medium">Widget</th>
                <th className="text-center px-4 py-3 font-medium">Inbox</th>
                <th className="text-center px-4 py-3 font-medium">API</th>
                <th className="text-center px-4 py-3 font-medium">Realtime</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c, i) => (
                <tr key={c.name} className={`border-t border-gray-100 ${i === 0 ? 'bg-indigo-50 font-semibold' : ''}`}>
                  <td className="px-4 py-3">{c.name} {i === 0 && '🏆'}</td>
                  <td className="px-4 py-3 text-center">{c.price}</td>
                  <td className="px-4 py-3 text-center">{c.widget}</td>
                  <td className="px-4 py-3 text-center">{c.inbox}</td>
                  <td className="px-4 py-3 text-center">{c.api}</td>
                  <td className="px-4 py-3 text-center">{c.realtime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your account settings. No cancellation fees.' },
            { q: 'Do you offer a free trial?', a: 'Yes — the Free plan is forever free. No credit card needed.' },
            { q: 'What payment methods do you accept?', a: 'All major credit/debit cards via Stripe.' },
            { q: 'How does the widget work?', a: 'One script tag in your site\'s HTML. Loads a self-contained chat bubble. No React, no heavy deps.' },
          ].map(faq => (
            <div key={faq.q}>
              <div className="font-semibold mb-1">{faq.q}</div>
              <div className="text-gray-500 text-sm">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
