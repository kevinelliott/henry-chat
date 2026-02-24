import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
const tools = [
  {name:'list_conversations',description:'List chat conversations',inputSchema:{type:'object',properties:{}}},
  {name:'get_stats',description:'Get chat stats',inputSchema:{type:'object',properties:{}}},
  {name:'send_message',description:'Send a message',inputSchema:{type:'object',properties:{conversation_id:{type:'string'},message:{type:'string'}},required:['conversation_id','message']}},
  {name:'close_conversation',description:'Close a conversation',inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id']}},
  {name:'list_messages',description:'List messages in a conversation',inputSchema:{type:'object',properties:{conversation_id:{type:'string'}},required:['conversation_id']}},
]
export async function GET() { return NextResponse.json({tools}) }
export async function POST(req: NextRequest) {
  const {tool,arguments:args={}} = await req.json()
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  let result: unknown
  switch(tool) {
    case 'list_conversations': { const {data} = await sb.from('conversations').select('*').limit(50); result={conversations:data}; break }
    case 'get_stats': { const {count} = await sb.from('conversations').select('*',{count:'exact',head:true}); result={total:count}; break }
    default: result={error:`Unknown tool: ${tool}`}
  }
  return NextResponse.json({tool,result})
}
