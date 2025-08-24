// read query params
const params = new URLSearchParams(window.location.search);
const group = params.get('group');
const user = params.get('user') || 'anonymous';
// Set initial state
const sendBtn = document.getElementById('post_btn') || document.getElementById('send_msg');

// sendBtn.disabled = input.value.trim().length === 0;
const socket = io();
document.getElementById('chat_title').textContent = `Group: ${group}`;
document.getElementById('msg_input').focus();
const input = document.getElementById('msg_input');
input.addEventListener('input', () => {
  if (sendBtn) sendBtn.disabled = input.value.trim().length === 0;
});

// extract send logic so Enter works regardless of which button exists
function sendMessage(){
  const msg = input.value.trim();
  if (!msg) return;
  const now = Date.now();
  const localPost = {sender: user, message: msg, ts: now};
  renderPost(localPost, true);
  socket.emit('chatMessage', { groupName: group, message: msg, sender: user, ts: now });
  input.value = '';
  if (sendBtn) sendBtn.disabled = true;
}

// join the room after socket connection
socket.on('connect', () => {
  socket.emit('joinGroup', group);
});

// helper: check duplicate by comparing dataset sender+message on last cards
function isDuplicatePost(payload){
  try {
    const messagesEl = document.getElementById('messages');
    if (!messagesEl) return false;
    const cards = Array.from(messagesEl.querySelectorAll('.post-card'));
    const msg = (payload.message || '').trim();
    const sender = (payload.sender || '').trim();
    // check last 8 posts
    for (let i = Math.max(0, cards.length - 8); i < cards.length; i++){
      const card = cards[i];
      if (!card) continue;
      const ds = card.dataset.sender || '';
      const dm = card.dataset.message || '';
      if (ds.trim() === sender && dm.trim() === msg) return true;
    }
  } catch(e){ /* ignore */ }
  return false;
}

// append helper (fallback)
function appendMessage(text){
  const div = document.createElement('div');
  div.textContent = text;
  document.getElementById('messages').appendChild(div);
  const messagesEl = document.getElementById('messages');
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function formatTimestamp(ts){
  const d = new Date(ts || Date.now());
  return d.toLocaleString();
}

// send message handler (works if button exists)
if (sendBtn) {
  sendBtn.addEventListener('click', sendMessage);
}

// allow Enter to send
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    // call sendMessage directly so Enter works even if button id changed
    sendMessage();
  }
});

// receive messages from other users
socket.on('chatMessage', (payload) => {
  // payload is { sender, message }
  if (payload && payload.sender) {
    // avoid double-rendering local messages that have already been shown
    if (!isDuplicatePost(payload)) {
      renderPost(payload, false);
    }
  } else {
    // fallback support for string payloads
    appendMessage(payload);
  }
});

socket.on('chatHistory', (history) => {
  if (!Array.isArray(history) || history.length === 0) return;
  // ensure oldest -> newest by sorting on ts / created_at
  const messagesEl = document.getElementById('messages');
  if (!messagesEl) return;
  messagesEl.innerHTML = ''; // clear existing
  const sorted = history.slice().sort((a,b) => {
    const ta = (a && (a.ts || a.created_at)) || 0;
    const tb = (b && (b.ts || b.created_at)) || 0;
    return ta - tb;
  });
  sorted.forEach(post => renderPost(post, false));
});

function escapeHTML(str) {
  return String(str).replace(/[&<>'"/]/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','\'':'&#39;','"':'&quot;','/':'&#x2F;'}[c];
  });
}

function renderPost(post, isLocal = false){
  const messagesEl = document.getElementById('messages');
  if (!messagesEl) return;
  const card = document.createElement('div');
  card.className = 'post-card' + (isLocal ? ' local' : '');
  // store sender/message for duplicate checks
  card.dataset.sender = (post.sender || '').toString();
  card.dataset.message = (post.message || '').toString();

  const header = document.createElement('div');
  header.className = 'post-header';
  const author = document.createElement('div');
  author.className = 'author';
  // show 'You' for local posts for UX but keep dataset.sender for matching
  author.textContent = isLocal ? 'You' : escapeHTML(post.sender || 'anonymous');
  const time = document.createElement('div');
  time.className = 'time';
  time.textContent = formatTimestamp(post.ts || post.created_at || Date.now());
  header.appendChild(author);
  header.appendChild(time);

  const body = document.createElement('div');
  body.className = 'post-body';
  body.innerHTML = escapeHTML(post.message);

  card.appendChild(header);
  card.appendChild(body);
  messagesEl.appendChild(card);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}