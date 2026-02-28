import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(req: NextRequest, { params }: { params: { widgetKey: string } }) {
  const widgetKey = params.widgetKey.replace(/\.js$/, '')
  
  const { data: widget } = await supabaseAdmin
    .from('widgets')
    .select('*')
    .eq('widget_key', widgetKey)
    .eq('enabled', true)
    .single()

  if (!widget) {
    return new NextResponse('// Widget not found', { status: 404, headers: { 'Content-Type': 'application/javascript' } })
  }

  const origin = req.nextUrl.origin
  const js = `
(function() {
  var WIDGET_KEY = '${widget.widget_key}';
  var COLOR = '${widget.color}';
  var WELCOME = '${widget.welcome_message.replace(/'/g, "\\'")}';
  var API = '${origin}';
  var convToken = localStorage.getItem('hc_token_${widgetKey}');
  var convId = localStorage.getItem('hc_conv_${widgetKey}');
  var open = false;
  var pollInterval;

  // Styles
  var style = document.createElement('style');
  style.textContent = [
    '#hc-bubble{position:fixed;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;background:' + COLOR + ';cursor:pointer;z-index:999999;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(0,0,0,.25);transition:transform .2s}',
    '#hc-bubble:hover{transform:scale(1.1)}',
    '#hc-bubble svg{width:28px;height:28px;fill:white}',
    '#hc-panel{position:fixed;bottom:90px;right:24px;width:360px;max-height:520px;background:white;border-radius:16px;box-shadow:0 8px 40px rgba(0,0,0,.18);z-index:999998;display:none;flex-direction:column;overflow:hidden;font-family:-apple-system,sans-serif}',
    '#hc-panel.open{display:flex}',
    '#hc-header{background:' + COLOR + ';color:white;padding:16px;font-weight:600;font-size:15px}',
    '#hc-messages{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:8px;min-height:200px}',
    '.hc-msg{max-width:80%;padding:10px 14px;border-radius:14px;font-size:14px;line-height:1.4}',
    '.hc-msg.visitor{background:#f1f0fe;align-self:flex-end}',
    '.hc-msg.agent{background:#f3f4f6;align-self:flex-start}',
    '#hc-input-area{padding:12px;border-top:1px solid #e5e7eb;display:flex;gap:8px}',
    '#hc-input{flex:1;border:1px solid #d1d5db;border-radius:8px;padding:8px 12px;font-size:14px;outline:none}',
    '#hc-input:focus{border-color:' + COLOR + '}',
    '#hc-send{background:' + COLOR + ';color:white;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600}',
    '#hc-name-form{padding:16px;display:flex;flex-direction:column;gap:8px}',
    '#hc-name-form input{border:1px solid #d1d5db;border-radius:8px;padding:8px 12px;font-size:14px;outline:none}',
    '#hc-name-form button{background:' + COLOR + ';color:white;border:none;padding:10px;border-radius:8px;cursor:pointer;font-weight:600}',
  ].join('');
  document.head.appendChild(style);

  // Bubble
  var bubble = document.createElement('div');
  bubble.id = 'hc-bubble';
  bubble.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
  document.body.appendChild(bubble);

  // Panel
  var panel = document.createElement('div');
  panel.id = 'hc-panel';
  panel.innerHTML = '<div id="hc-header">💬 Chat with us</div><div id="hc-messages"></div><div id="hc-input-area" style="display:none"><input id="hc-input" placeholder="Type a message..." /><button id="hc-send">Send</button></div>';
  document.body.appendChild(panel);

  var messagesEl = document.getElementById('hc-messages');
  var inputArea = document.getElementById('hc-input-area');
  var inputEl = document.getElementById('hc-input');
  var sendBtn = document.getElementById('hc-send');

  function addMsg(content, sender) {
    var el = document.createElement('div');
    el.className = 'hc-msg ' + sender;
    el.textContent = content;
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showNameForm() {
    messagesEl.innerHTML = '';
    addMsg(WELCOME, 'agent');
    var form = document.createElement('div');
    form.id = 'hc-name-form';
    form.innerHTML = '<input id="hc-name" placeholder="Your name" /><input id="hc-email" placeholder="Email (optional)" type="email" /><button>Start Chat</button>';
    form.querySelector('button').onclick = function() {
      var name = document.getElementById('hc-name').value.trim();
      var email = document.getElementById('hc-email').value.trim();
      if (!name) { alert('Please enter your name'); return; }
      startConversation(name, email);
      form.remove();
    };
    messagesEl.appendChild(form);
  }

  function startConversation(name, email) {
    fetch(API + '/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ widget_key: WIDGET_KEY, visitor_name: name, visitor_email: email || null, content: null, init: true })
    }).then(r => r.json()).then(function(data) {
      convToken = data.visitor_token;
      convId = data.conversation_id;
      localStorage.setItem('hc_token_${widgetKey}', convToken);
      localStorage.setItem('hc_conv_${widgetKey}', convId);
      messagesEl.innerHTML = '';
      addMsg(WELCOME, 'agent');
      inputArea.style.display = 'flex';
      startPolling();
    });
  }

  function loadConversation() {
    fetch(API + '/api/messages/' + convId + '?token=' + convToken)
      .then(r => r.json()).then(function(data) {
        messagesEl.innerHTML = '';
        (data.messages || []).forEach(function(m) { addMsg(m.content, m.sender); });
        inputArea.style.display = 'flex';
        startPolling();
      }).catch(showNameForm);
  }

  function startPolling() {
    if (pollInterval) return;
    var lastId = null;
    pollInterval = setInterval(function() {
      if (!convId || !convToken) return;
      fetch(API + '/api/messages/' + convId + '?token=' + convToken + (lastId ? '&after=' + lastId : ''))
        .then(r => r.json()).then(function(data) {
          (data.messages || []).forEach(function(m) {
            if (m.sender === 'agent') { addMsg(m.content, 'agent'); lastId = m.id; }
          });
        });
    }, 3000);
  }

  function sendMessage() {
    var content = inputEl.value.trim();
    if (!content) return;
    inputEl.value = '';
    addMsg(content, 'visitor');
    fetch(API + '/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation_id: convId, visitor_token: convToken, content: content, sender: 'visitor' })
    });
  }

  sendBtn.onclick = sendMessage;
  inputEl.onkeydown = function(e) { if (e.key === 'Enter') sendMessage(); };

  bubble.onclick = function() {
    open = !open;
    panel.classList.toggle('open', open);
    if (open && !convId) showNameForm();
    else if (open && convId && inputArea.style.display === 'none') loadConversation();
  };
})();
`

  return new NextResponse(js, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=60',
      'Access-Control-Allow-Origin': '*',
    }
  })
}
