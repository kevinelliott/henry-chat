import { NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  const js = `(function() {
  'use strict';

  var SITE_ID = document.currentScript ? document.currentScript.getAttribute('data-site') : '';
  var COLOR = document.currentScript ? (document.currentScript.getAttribute('data-color') || '#4F46E5') : '#4F46E5';
  var GREETING = document.currentScript ? (document.currentScript.getAttribute('data-greeting') || 'Hi! How can we help?') : 'Hi! How can we help?';
  var AGENT = document.currentScript ? (document.currentScript.getAttribute('data-agent') || 'Support') : 'Support';
  var BASE_URL = 'https://henry-chat.vercel.app';

  var convId = null;
  var isOpen = false;
  var styles = \`
    #hc-bubble { position:fixed; bottom:24px; right:24px; z-index:99999; }
    #hc-btn { width:56px; height:56px; border-radius:50%; background:\${COLOR}; border:none; cursor:pointer; box-shadow:0 4px 16px rgba(0,0,0,0.18); display:flex; align-items:center; justify-content:center; font-size:26px; color:#fff; transition:transform 0.2s; }
    #hc-btn:hover { transform:scale(1.08); }
    #hc-window { display:none; position:fixed; bottom:92px; right:24px; width:340px; height:480px; background:#fff; border-radius:16px; box-shadow:0 8px 40px rgba(0,0,0,0.18); z-index:99998; flex-direction:column; overflow:hidden; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; }
    #hc-window.open { display:flex; }
    #hc-head { background:\${COLOR}; padding:16px; color:#fff; }
    #hc-head-name { font-weight:700; font-size:15px; }
    #hc-head-sub { font-size:12px; opacity:0.8; margin-top:2px; }
    #hc-msgs { flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:10px; background:#f9fafb; }
    .hc-msg { max-width:80%; padding:10px 14px; border-radius:16px; font-size:13px; line-height:1.4; }
    .hc-msg.visitor { background:\${COLOR}; color:#fff; align-self:flex-end; border-bottom-right-radius:4px; }
    .hc-msg.agent { background:#fff; color:#111; align-self:flex-start; border:1px solid #e5e7eb; border-bottom-left-radius:4px; }
    #hc-form { padding:12px; border-top:1px solid #e5e7eb; background:#fff; display:flex; gap:8px; }
    #hc-input { flex:1; border:1px solid #e5e7eb; border-radius:20px; padding:9px 14px; font-size:13px; outline:none; }
    #hc-input:focus { border-color:\${COLOR}; }
    #hc-send { background:\${COLOR}; color:#fff; border:none; border-radius:20px; padding:9px 18px; font-size:13px; cursor:pointer; font-weight:600; }
    #hc-send:hover { opacity:0.9; }
  \`;

  function injectStyles() {
    var s = document.createElement('style');
    s.textContent = styles;
    document.head.appendChild(s);
  }

  function addMsg(body, sender) {
    var msgs = document.getElementById('hc-msgs');
    var div = document.createElement('div');
    div.className = 'hc-msg ' + sender;
    div.textContent = body;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendMsg() {
    var input = document.getElementById('hc-input');
    var body = input.value.trim();
    if (!body) return;
    input.value = '';
    addMsg(body, 'visitor');

    if (!convId) {
      fetch(BASE_URL + '/api/chat/' + SITE_ID + '/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: body })
      }).then(function(r) { return r.json(); }).then(function(data) {
        convId = data.convId;
        pollMessages();
      }).catch(function() {});
    } else {
      fetch(BASE_URL + '/api/chat/' + SITE_ID + '/' + convId, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: body, sender: 'visitor' })
      }).catch(function() {});
    }
  }

  var lastMsgCount = 0;
  function pollMessages() {
    if (!convId) return;
    fetch(BASE_URL + '/api/chat/' + SITE_ID + '/' + convId)
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data.messages) {
          var newMsgs = data.messages.slice(lastMsgCount);
          newMsgs.forEach(function(m) {
            if (m.sender === 'agent') addMsg(m.body, 'agent');
          });
          lastMsgCount = data.messages.length;
        }
      }).catch(function() {});
    setTimeout(pollMessages, 3000);
  }

  function build() {
    injectStyles();

    var bubble = document.createElement('div');
    bubble.id = 'hc-bubble';

    var btn = document.createElement('button');
    btn.id = 'hc-btn';
    btn.textContent = '💬';
    btn.setAttribute('aria-label', 'Open chat');

    var win = document.createElement('div');
    win.id = 'hc-window';
    win.innerHTML =
      '<div id="hc-head"><div id="hc-head-name">' + AGENT + '</div><div id="hc-head-sub">We usually reply instantly</div></div>' +
      '<div id="hc-msgs"><div class="hc-msg agent">' + GREETING + '</div></div>' +
      '<div id="hc-form"><input id="hc-input" type="text" placeholder="Type a message..." /><button id="hc-send">Send</button></div>';

    bubble.appendChild(btn);
    bubble.appendChild(win);
    document.body.appendChild(bubble);

    btn.addEventListener('click', function() {
      isOpen = !isOpen;
      win.classList.toggle('open', isOpen);
      btn.textContent = isOpen ? '✕' : '💬';
    });

    document.getElementById('hc-send').addEventListener('click', sendMsg);
    document.getElementById('hc-input').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') sendMsg();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();`

  return new NextResponse(js, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  })
}
