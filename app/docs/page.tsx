import Link from 'next/link'

export default function Docs() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="font-bold text-xl">🗨️ HenryChat</Link>
        <span className="text-gray-300">·</span>
        <Link href="/features" className="text-sm text-gray-500 hover:text-gray-900">Features</Link>
        <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-900">Pricing</Link>
        <div className="ml-auto">
          <Link href="/dashboard" className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700">
            Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pt-16 pb-24">
        <h1 className="text-4xl font-bold mb-4">Documentation</h1>
        <p className="text-gray-500 text-lg mb-12">Everything you need to add live chat to your site.</p>

        {/* Quick Start */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
          <p className="text-gray-600 mb-4">Add this script tag to your site&apos;s <code className="bg-gray-100 px-1 rounded">&lt;head&gt;</code>:</p>
          <div className="bg-gray-900 text-green-400 rounded-xl p-4 font-mono text-sm">
            {'<script src="https://henry-chat.vercel.app/widget.js" data-site="YOUR_SITE_ID"></script>'}
          </div>
          <p className="text-sm text-gray-500 mt-3">Replace <code className="bg-gray-100 px-1 rounded">YOUR_SITE_ID</code> with the ID from your Dashboard → Embed page.</p>
        </section>

        {/* REST API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">REST API</h2>
          <div className="space-y-4">
            {[
              { method: 'POST', path: '/api/chat/[siteId]/start', desc: 'Start a new conversation' },
              { method: 'GET', path: '/api/chat/[siteId]/[convId]', desc: 'Get messages for a conversation' },
              { method: 'POST', path: '/api/chat/[siteId]/[convId]', desc: 'Send a message (widget → agent)' },
              { method: 'PATCH', path: '/api/v1/conversations/[id]', desc: 'Resolve or reopen a conversation (auth required)' },
            ].map(ep => (
              <div key={ep.path} className="border border-gray-200 rounded-xl p-4 flex items-start gap-4">
                <span className={`text-xs font-bold px-2 py-1 rounded ${ep.method === 'GET' ? 'bg-blue-100 text-blue-700' : ep.method === 'POST' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  {ep.method}
                </span>
                <div>
                  <code className="font-mono text-sm text-gray-800">{ep.path}</code>
                  <p className="text-sm text-gray-500 mt-1">{ep.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MCP */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">MCP Endpoint</h2>
          <p className="text-gray-600 mb-4">Connect your AI assistant to HenryChat via MCP at <code className="bg-gray-100 px-1 rounded">/api/mcp</code>.</p>
          <div className="space-y-2">
            {[
              'list_conversations — list open conversations',
              'send_message — send a message to a conversation',
              'resolve_chat — mark a conversation as resolved',
              'get_stats — get dashboard stats',
              'list_sites — list your configured sites',
            ].map(tool => (
              <div key={tool} className="flex items-start gap-2 text-sm">
                <span className="text-indigo-500 font-bold mt-0.5">→</span>
                <code className="text-gray-700">{tool}</code>
              </div>
            ))}
          </div>
        </section>

        {/* Widget Config */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Widget Configuration</h2>
          <p className="text-gray-600 mb-4">Customize the widget with data attributes:</p>
          <div className="bg-gray-900 text-green-400 rounded-xl p-4 font-mono text-sm leading-relaxed">
            {'<script\n  src="https://henry-chat.vercel.app/widget.js"\n  data-site="SITE_ID"\n  data-color="#4F46E5"\n  data-greeting="Hi! How can we help?"\n  data-agent="Henry"\n></script>'}
          </div>
        </section>

        <div className="border-t border-gray-100 pt-8 flex gap-4">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700">
            Open Dashboard →
          </Link>
          <Link href="/pricing" className="border border-gray-200 px-6 py-3 rounded-xl font-semibold hover:border-gray-400">
            View Pricing
          </Link>
        </div>
      </div>
    </div>
  )
}
