export const dynamic = 'force-dynamic'
import Link from 'next/link'

const DEMO_CONVERSATIONS = [
  { id: 'chat-001', visitor: 'Visitor #1842', preview: 'Hi, I have a question about pricing', time: '2 min ago', status: 'open', unread: 2 },
  { id: 'chat-002', visitor: 'Alex (alex@acme.com)', preview: 'Does this integrate with Zapier?', time: '14 min ago', status: 'open', unread: 1 },
  { id: 'chat-003', visitor: 'Visitor #1841', preview: 'Thanks, that worked!', time: '1 hr ago', status: 'resolved', unread: 0 },
]

const DEMO_MESSAGES: Record<string, { sender: string; body: string; time: string }[]> = {
  'chat-001': [
    { sender: 'visitor', body: 'Hi, I have a question about pricing', time: '2 min ago' },
    { sender: 'visitor', body: 'Is there a free trial?', time: '1 min ago' },
  ],
  'chat-002': [
    { sender: 'visitor', body: 'Does this integrate with Zapier?', time: '14 min ago' },
  ],
  'chat-003': [
    { sender: 'agent', body: 'Hi! How can I help you today?', time: '2 hr ago' },
    { sender: 'visitor', body: 'I was having trouble embedding the widget', time: '1.5 hr ago' },
    { sender: 'agent', body: 'Sure! Just paste the script tag into your site\'s <head>', time: '1.2 hr ago' },
    { sender: 'visitor', body: 'Thanks, that worked!', time: '1 hr ago' },
  ],
}

export default function Inbox() {
  const activeId = 'chat-001'
  const activeConv = DEMO_CONVERSATIONS.find(c => c.id === activeId)!
  const messages = DEMO_MESSAGES[activeId] || []

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-700 text-sm">← Dashboard</Link>
          <span className="text-gray-300">·</span>
          <span className="text-xl font-bold text-gray-900">🗨️ HenryChat</span>
        </div>
        <div className="text-sm text-gray-500">Inbox</div>
      </header>

      <div className="flex h-[calc(100vh-65px)]">
        {/* Conversation list */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="font-semibold text-sm text-gray-700">All Conversations</div>
          </div>
          {DEMO_CONVERSATIONS.map(conv => (
            <div key={conv.id} className={`px-4 py-3 border-b border-gray-50 cursor-pointer hover:bg-gray-50 ${conv.id === activeId ? 'bg-indigo-50 border-l-2 border-l-indigo-500' : ''}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {conv.unread > 0 && (
                    <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shrink-0">
                      {conv.unread}
                    </span>
                  )}
                  <span className="text-sm font-medium text-gray-900 truncate">{conv.visitor}</span>
                </div>
                <span className="text-xs text-gray-400">{conv.time}</span>
              </div>
              <div className="text-xs text-gray-500 truncate">{conv.preview}</div>
              <div className="mt-1">
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${conv.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {conv.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chat view */}
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900">{activeConv.visitor}</div>
              <div className="text-xs text-gray-400">Started {activeConv.time}</div>
            </div>
            <button className="text-sm border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 text-gray-600">
              Mark Resolved ✓
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${msg.sender === 'agent' ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-800'}`}>
                  <div>{msg.body}</div>
                  <div className={`text-xs mt-1 ${msg.sender === 'agent' ? 'text-indigo-200' : 'text-gray-400'}`}>{msg.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Reply box */}
          <div className="bg-white border-t border-gray-200 px-6 py-4">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Type a reply..."
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
