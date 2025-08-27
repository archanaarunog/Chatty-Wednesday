const socket = io();

// Info panel wiring: open/close, prefill, join (UI-only)
const infoBtn = document.getElementById('info_button');
const infoPanel = document.getElementById('info_panel');
const infoClose = document.getElementById('info_close');
const infoJoin = document.getElementById('info_join');

function openInfoPanel(){
  if (!infoPanel || !infoBtn) return;
  infoPanel.style.display = 'flex';
  infoPanel.setAttribute('aria-hidden','false');
  infoBtn.setAttribute('aria-expanded','true');
  // focus first actionable element
  const first = infoPanel.querySelector('#info_join') || infoPanel.querySelector('button');
  if (first) first.focus();
}
function closeInfoPanel(){
  if (!infoPanel || !infoBtn) return;
  infoPanel.style.display = 'none';
  infoPanel.setAttribute('aria-hidden','true');
  infoBtn.setAttribute('aria-expanded','false');
  infoBtn.focus();
}
if (infoBtn) infoBtn.addEventListener('click', openInfoPanel);
if (infoClose) infoClose.addEventListener('click', closeInfoPanel);
// join from panel: prefill main form and trigger existing join handler
if (infoJoin) infoJoin.addEventListener('click', () => {
  const demoGroup = document.getElementById('info_demo_group')?.textContent || 'Chatty Wednesday';
  const demoPass = document.getElementById('info_demo_password')?.textContent || '';
  const groupInput = document.getElementById('group_name');
  const passInput = document.getElementById('group_password');
  if (groupInput) groupInput.value = demoGroup;
  if (passInput) passInput.value = demoPass;
  // small visual feedback
  const status = document.getElementById('info_status');
  if (status) { status.textContent = 'Prefilled values. Joining...'; }
  // trigger existing join button click (which carries the existing join flow)
  const joinBtn = document.getElementById('join_group');
  if (joinBtn) joinBtn.click();
});
// keyboard: Esc to close when panel open
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && infoPanel && infoPanel.getAttribute('aria-hidden') === 'false'){
    closeInfoPanel();
  }
});

// Join / create group flow
document.getElementById('join_group').addEventListener('click', function () {
    const groupName = document.getElementById('group_name').value.trim();
    const groupPassword = document.getElementById('group_password').value;
    if (!groupName) {
        showMessage('error', 'Please enter a group name');
        return;
    }

    fetch('/api/group', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ groupName, groupPassword })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'confirm') {
            // use in-page modal instead of browser confirm
            showConfirm(data.message, () => {
                // user accepted -> create group
                fetch('/api/group', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ groupName, groupPassword, confirmCreate: true })
                })
                .then(r => r.json())
                .then(newData => {
                    if (newData.status === 'success') {
                        onJoined(groupName, newData.message);
                    } else {
                        showMessage(newData.status, newData.message);
                    }
                })
                .catch(err => showMessage('error', 'Error: ' + err));
            }, () => {
                showMessage('info', 'Group creation cancelled');
            });
        } else if (data.status === 'success') {
            onJoined(groupName, data.message);
        } else {
            showMessage(data.status, data.message);
        }
    })
    .catch(error => {
        showMessage('error', 'Error: ' + error);
    });
});

function showMessage(status, message){
    const msgBox = document.getElementById('message_box');
    if (!msgBox) return;
    msgBox.textContent = message;
    msgBox.className = status;
    msgBox.style.display = 'block';
    if (status !== 'confirm'){
        setTimeout(() => { msgBox.style.display = 'none'; }, 3000);
    }
}

// helper to show/hide modal (called when server returns 'confirm')
function showConfirm(message, onYes, onNo){
  const text = document.getElementById('confirm_text');
  if (text) text.textContent = message;
  const modal = document.getElementById('confirm_modal');
  if (!modal) {
    // fallback to browser confirm if modal missing
    const ok = confirm(message);
    if (ok) onYes(); else if (onNo) onNo();
    return;
  }
  modal.style.display = 'flex';
  const yes = document.getElementById('confirm_yes');
  const no = document.getElementById('confirm_no');
  if (yes) {
    yes.onclick = () => { modal.style.display = 'none'; onYes(); };
  }
  if (no) {
    no.onclick = () => { modal.style.display = 'none'; if (onNo) onNo(); };
  }
}

// onJoined: called when the server confirms the user has joined or created the group.
// Steps performed here:
// 1. show a short success message to the user
// 2. (attempt to) inform the current socket to join the group room
// 3. gather the display name (user_name input) or use 'anonymous'
// 4. redirect the browser to a dedicated chat page (`chat.html`) with group and user
//    passed as URL query parameters so the chat page can initialize the socket again
// NOTE: emitting `joinGroup` on the current socket immediately before a full-page
// redirect will usually have no effect because navigation tears down the socket
// connection. The chat page (chat.js) should perform the socket connection and
// emit `joinGroup` on load. Keeping the emit here is harmless but not required.
function onJoined(groupName, msg){
  showMessage('success', msg);
  // attempt to join the room on the current socket (see note above)
  socket.emit('joinGroup', groupName);
  // collect a user display name (optional input on the index page)
  const user = document.getElementById('user_name')?.value.trim() || 'anonymous';
  // Redirect browser to chat.html and pass group & user in the URL as query parameters.
  // - `chat.html?...` is the target page.
  // - `${...}` are template literal placeholders inserted into the string.
  // - `encodeURIComponent(...)` escapes values so spaces/special characters are safe in a URL.
  // - Setting `window.location` navigates the browser to that URL (full page load).
  // On the chat page you can read them with: `const params = new URLSearchParams(window.location.search); params.get('group'); params.get('user');`
  window.location = `chat.html?group=${encodeURIComponent(groupName)}&user=${encodeURIComponent(user)}`;
}

// append message to UI
function appendMessage(text){
  const messagesEl = document.getElementById('messages');
  if (!messagesEl) return;
  const li = document.createElement('li');
  li.textContent = text;
  messagesEl.appendChild(li);
  // keep newest visible
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// safe send button hookup (guard in case HTML not present)
const sendBtn = document.getElementById('send_msg');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const input = document.getElementById('msg_input');
    if (!input) return;
    const msg = input.value.trim();
    if (!msg) return;
    const groupName = document.getElementById('group_name').value.trim();
    socket.emit('chatMessage', { groupName, message: msg });
    appendMessage('You: ' + msg);
    input.value = '';
  });
}

// single handler for incoming chat messages (append to UI)
socket.on('chatMessage', (message) => {
  appendMessage(message);
});