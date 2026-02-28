import Link from 'next/link'

const DEMO_SITE_ID = 'site_demo_abc123'

export default function Embed() {
  const snippet = `<script src="https://henry-chat.vercel.app/widget.js" data-site="${DEMO_SITE_ID}"></script>`

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-700 text-sm">← Dashboard</Link>
          <span className="text-gray-300">·</span>
          <span className="text-xl font-bold text-gray-900">🗨️ HenryChat</span>
        </div>
        <div className="text-sm text-gray-500">Embed</div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Add chat to your site</h1>
        <p className="text-gray-500 mb-8">Copy and paste this snippet into your site&apos;s <code className="bg-gray-100 px-1 rounded text-sm">&lt;head&gt;</code> or just before <code className="bg-gray-100 px-1 rounded text-sm">&lt;/body&gt;</code>.</p>

        {/* Snippet */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Your embed snippet</span>
            <button className="text-xs text-indigo-600 hover:underline">Copy to clipboard</button>
          </div>
          <div className="bg-gray-900 text-green-400 p-5 font-mono text-sm overflow-x-auto">
            {snippet}
          </div>
        </div>

        {/* Site ID */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <div className="text-sm font-semibold text-gray-700 mb-2">Your Site ID</div>
          <div className="font-mono text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">{DEMO_SITE_ID}</div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-sm font-semibold text-gray-700 mb-4">Platform guides</div>
          <div className="space-y-3">
            {[
              { platform: 'HTML / Static sites', step: 'Paste snippet before </body>' },
              { platform: 'Webflow', step: 'Site Settings → Custom Code → Footer Code' },
              { platform: 'WordPress', step: 'Use a plugin like "Insert Headers and Footers"' },
              { platform: 'Shopify', step: 'Online Store → Themes → Edit Code → theme.liquid' },
              { platform: 'Next.js', step: 'Add to app/layout.tsx in <head>' },
            ].map(g => (
              <div key={g.platform} className="flex items-start gap-3 text-sm">
                <span className="text-indigo-500 mt-0.5">→</span>
                <div>
                  <span className="font-medium">{g.platform}:</span>{' '}
                  <span className="text-gray-500">{g.step}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
