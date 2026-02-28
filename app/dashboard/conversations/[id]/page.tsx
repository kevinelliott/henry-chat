'use client'
import { useEffect, useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Message = { id: string; sender: string; content: string; created_at: string }
type Conversation = { id: string; visitor_name: string | null; visitor_email: string | null; status: string }

export default function ConversationPage({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else loadData()
    })
  }, [params.id])

  async function loadData() {
    const [{ data: conv }, { data: msgs }] = await Promise.all([
      supabase.from('conversations').select('*').eq('id', params.id).single(),
      supabase.from('messages').select('*').eq('conversation_id', params.id).order('created_at'),
    ])
    setConversation(conv)
    setMessages(msgs || [])
    setLoading(false)
    // Reset unread
    await supabase.from('conversations').update({ unread_count: 0 }).eq('id', params.id)
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  async function sendReply(e: React.FormEvent) {
    e.preventDefault()
    if (!reply.trim()) return
    const { data } = await supabase.from('messages').insert({
      conversation_id: params.id, sender: 'agent', content: reply
    }).select().single()
    if (data) setMessages(prev => [...prev, data])
    setReply('')
    await supabase.from('conversations').update({ updated_at: new Date().toISOString() }).eq('id', params.id)
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  async function closeConversation() {
    await supabase.from('conversations').update({ status: 'closed' }).eq('id', params.id)
    setConversation(prev => prev ? { ...prev, status: 'closed' } : prev)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-500 hover:text-gray-900">← Back</Link>
          <span className="font-semibold">{conversation?.visitor_name || 'Anonymous Visitor'}</span>
          {conversation?.visitor_email && <span className="text-gray-500 text-sm">{conversation.visitor_email}</span>}
          <span className={`text-xs px-2 py-1 rounded-full ${conversation?.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
            {conversation?.status}
          </span>
        </div>
        {conversation?.status === 'open' && (
          <button onClick={closeConversation} className="text-sm text-gray-600 border px-3 py-1.5 rounded-lg hover:bg-gray-50">
            Close Conversation
          </button>
        )}
      </nav>
      <div className="flex-1 overflow-y-auto p-6 max-w-3xl mx-auto w-full space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm ${
              msg.sender === 'agent' ? 'bg-indigo-600 text-white' : 'bg-white border text-gray-800'
            }`}>
              <p>{msg.content}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'agent' ? 'text-indigo-200' : 'text-gray-400'}`}>
                {new Date(msg.created_at).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      {conversation?.status === 'open' && (
        <div className="bg-white border-t p-4">
          <form onSubmit={sendReply} className="max-w-3xl mx-auto flex gap-3">
            <input value={reply} onChange={e=>setReply(e.target.value)} placeholder="Type your reply..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 font-semibold">
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
