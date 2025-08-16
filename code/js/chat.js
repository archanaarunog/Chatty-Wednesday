// read query params
const params = new URLSearchParams(window.location.search);
const group = params.get('group');
const user = params.get('user') || 'anonymous';
// Set initial state
const sendBtn = document.getElementById('send_msg');

// sendBtn.disabled = input.value.trim().length === 0;
const socket = io();
document.getElementById('chat_title').textContent = `Group: ${group}`;
document.getElementById('msg_input').focus();
const input = document.getElementById('msg_input');
input.addEventListener('input', () => {
  sendBtn.disabled = input.value.trim().length === 0;
});


// join the room after socket connection
socket.on('connect', () => {
  socket.emit('joinGroup', group);
});

// append helper
function appendMessage(text){
  const li = document.createElement('li');
  li.textContent = text;
  document.getElementById('messages').appendChild(li);
  const messagesEl = document.getElementById('messages');
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// send message handler
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const input = document.getElementById('msg_input');
    const msg = input.value.trim();
    if (!msg) return;
    // append locally for immediate feedback
    // appendMessage(`You: ${msg}`);
    const localPost = {sender: user, message: msg, tx: Date.now()};
    renderPost(localPost, true);
    // send to server including sender
    socket.emit('chatMessage', { groupName: group, message: msg, sender: user });
    input.value = '';
  });
}

// receive messages from other users
socket.on('chatMessage', (payload) => {
  // payload is { sender, message }
  if (payload && payload.sender) {
    renderPost(payload, false);
  } else {
    // fallback support for string payloads
    appendMessage(payload);
  }
});


socket.on('chatHistory', (history) => {
  if (!Array.isArray(history) || history.length === 0) return;
  // ensure oldest -> newest; reverse() if server returns newest first
  history.reverse().forEach(post => renderPost(post, false));
});

function escapeHTML(str) {
  return str.replace(/[&<>'"/]/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','\'':'&#39;','"':'&quot;','/':'&#x2F;'}[c];
  });
}

function renderPost(post, isLocal = false){
  const messagesEl = document.getElementById('messages');
  if (!messagesEl) return;
  const li = document.createElement('li');
  li.className = 'post' + (isLocal ? ' local ' : '');
  const header = document.createElement('div');
  header.className = 'post-header';
  const author = document.createElement('span');
  author.className = 'author';
  author.textContent = isLocal ? 'You' : escapeHTML(post.sender || 'anonymous');
  const time = document.createElement('span');
  time.className = 'time';
  time.textContent = new Date(post.ts || post.created_at || Date.now()).toLocaleTimeString();
  header.appendChild(author);
  header.appendChild(time);
  const body = document.createElement('div');
  body.className = 'post-body';
  body.innerHTML = escapeHTML(post.message);
  li.appendChild(header);
  li.appendChild(body);
  messagesEl.appendChild(li);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}