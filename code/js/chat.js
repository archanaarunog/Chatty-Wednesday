// Enhanced Chat Application - Trinity's Frontend Improvements
// read query params
const params = new URLSearchParams(window.location.search);
const group = params.get('group') || 'general';
const user = params.get('user') || 'anonymous';

// DOM elements
const sendBtn = document.getElementById('post_btn');
const input = document.getElementById('msg_input');
const messagesEl = document.getElementById('messages');
const chatTitle = document.getElementById('chat_title');

// Connection status indicator
let connectionStatus = document.createElement('div');
connectionStatus.className = 'connection-status connecting';
connectionStatus.textContent = 'Connecting...';
document.body.appendChild(connectionStatus);

// Socket.IO connection
const socket = io({
  transports: ['websocket', 'polling'],
  timeout: 5000,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000
});

// Set initial state
chatTitle.textContent = `Group: ${group}`;
input.focus();

// Connection event handlers
socket.on('connect', () => {
  console.log('Connected to server');
  updateConnectionStatus('connected', 'Connected');
  socket.emit('joinGroup', group);
});

socket.on('disconnect', () => {
  console.log('Disconnected from server');
  updateConnectionStatus('disconnected', 'Disconnected');
});

socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
  updateConnectionStatus('disconnected', 'Connection Failed');
});

socket.on('reconnect', () => {
  console.log('Reconnected');
  updateConnectionStatus('connected', 'Reconnected');
  socket.emit('joinGroup', group);
});

socket.on('reconnect_error', () => {
  updateConnectionStatus('disconnected', 'Reconnection Failed');
});

function updateConnectionStatus(status, text) {
  connectionStatus.className = `connection-status ${status}`;
  connectionStatus.textContent = text;

  // Auto-hide after 3 seconds if connected
  if (status === 'connected') {
    setTimeout(() => {
      connectionStatus.style.opacity = '0';
      setTimeout(() => connectionStatus.style.display = 'none', 300);
    }, 3000);
  } else {
    connectionStatus.style.display = 'block';
    connectionStatus.style.opacity = '1';
  }
}

// Input validation and button state
input.addEventListener('input', () => {
  const isValid = input.value.trim().length > 0 && input.value.trim().length <= 1000;
  if (sendBtn) {
    sendBtn.disabled = !isValid;
  }
});

// Send message function
function sendMessage() {
  const message = input.value.trim();

  if (!message) return;
  if (message.length > 1000) {
    showError('Message too long (max 1000 characters)');
    return;
  }

  if (!socket.connected) {
    showError('Not connected to server. Please check your connection.');
    return;
  }

  const now = Date.now();
  const localPost = {
    sender: user,
    message: message,
    ts: now,
    groupName: group
  };

  // Optimistic UI update
  renderPost(localPost, true);

  // Send to server
  socket.emit('chatMessage', {
    groupName: group,
    message: message,
    sender: user,
    ts: now
  });

  // Clear input
  input.value = '';
  if (sendBtn) sendBtn.disabled = true;

  // Refocus input
  input.focus();
}

// Event listeners
if (sendBtn) {
  sendBtn.addEventListener('click', sendMessage);
}

// Enter to send (Shift+Enter for new line)
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Error display function
function showError(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;

  messagesEl.appendChild(errorDiv);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 5000);

  // Scroll to show error
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// System message display
function showSystemMessage(message) {
  const systemDiv = document.createElement('div');
  systemDiv.className = 'system-message';
  systemDiv.textContent = message;

  messagesEl.appendChild(systemDiv);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    if (systemDiv.parentNode) {
      systemDiv.remove();
    }
  }, 3000);
}

// Duplicate check function
function isDuplicatePost(payload) {
  try {
    if (!messagesEl) return false;
    const cards = Array.from(messagesEl.querySelectorAll('.post-card'));
    const msg = (payload.message || '').trim();
    const sender = (payload.sender || '').trim();

    // Check last 8 posts
    for (let i = Math.max(0, cards.length - 8); i < cards.length; i++) {
      const card = cards[i];
      if (!card) continue;
      const ds = card.dataset.sender || '';
      const dm = card.dataset.message || '';
      if (ds.trim() === sender && dm.trim() === msg) return true;
    }
  } catch(e) {
    console.warn('Duplicate check error:', e);
  }
  return false;
}

// Fallback message appender
function appendMessage(text) {
  const div = document.createElement('div');
  div.className = 'post-card';
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Timestamp formatter
function formatTimestamp(ts) {
  const d = new Date(ts || Date.now());
  const now = new Date();
  const diff = now - d;

  // Less than 1 minute ago
  if (diff < 60000) {
    return 'Just now';
  }

  // Less than 1 hour ago
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `${minutes}m ago`;
  }

  // Today
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  }

  // This week
  const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
  if (d > weekAgo) {
    return d.toLocaleDateString([], {weekday: 'short'}) + ' ' +
           d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  }

  // Older
  return d.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Receive messages from other users
socket.on('chatMessage', (payload) => {
  if (payload && payload.sender) {
    if (!isDuplicatePost(payload)) {
      renderPost(payload, false);
    }
  } else if (payload && payload.sender === 'system') {
    showSystemMessage(payload.message);
  } else {
    // Fallback for string payloads
    appendMessage(payload);
  }
});

// Handle chat history
socket.on('chatHistory', (history) => {
  if (!Array.isArray(history) || history.length === 0) return;

  if (!messagesEl) return;

  // Clear existing messages
  messagesEl.innerHTML = '';

  // Sort by timestamp (oldest first)
  const sorted = history.slice().sort((a, b) => {
    const ta = (a && (a.ts || a.created_at)) || 0;
    const tb = (b && (b.ts || b.created_at)) || 0;
    return ta - tb;
  });

  // Render all messages
  sorted.forEach(post => renderPost(post, false));

  // Scroll to bottom
  messagesEl.scrollTop = messagesEl.scrollHeight;
});

// HTML escaping
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>'"/]/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','\'':'&#39;','"':'&quot;','/':'&#x2F;'}[c];
  });
}

// Enhanced message rendering
function renderPost(post, isLocal = false) {
  if (!messagesEl) return;

  const card = document.createElement('div');
  card.className = `post-card${isLocal ? ' own-message' : ''}`;

  // Store data for duplicate checking
  card.dataset.sender = (post.sender || '').toString();
  card.dataset.message = (post.message || '').toString();

  // Sender name
  const senderDiv = document.createElement('div');
  senderDiv.className = 'sender';
  senderDiv.textContent = isLocal ? 'You' : escapeHTML(post.sender || 'anonymous');

  // Message content
  const messageDiv = document.createElement('div');
  messageDiv.className = 'message';
  messageDiv.innerHTML = escapeHTML(post.message || '');

  // Timestamp
  const timestampDiv = document.createElement('div');
  timestampDiv.className = 'timestamp';
  timestampDiv.textContent = formatTimestamp(post.ts || post.created_at || Date.now());

  // Assemble card
  card.appendChild(senderDiv);
  card.appendChild(messageDiv);
  card.appendChild(timestampDiv);

  messagesEl.appendChild(card);

  // Smooth scroll to bottom
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Typing indicator (for future enhancement)
let typingTimeout;
function showTypingIndicator() {
  const indicator = document.querySelector('.typing-indicator');
  if (indicator) {
    indicator.classList.add('show');
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      indicator.classList.remove('show');
    }, 1000);
  }
}

// Window focus/blur handling
window.addEventListener('focus', () => {
  document.title = 'Chatty Wednesday';
});

window.addEventListener('blur', () => {
  // Could add unread message count to title
});

// Responsive adjustments
function handleResize() {
  // Adjust message area height on mobile
  if (window.innerWidth < 768) {
    const chat = document.getElementById('chat');
    if (chat) {
      chat.style.height = `${window.innerHeight - 200}px`;
    }
  }
}

window.addEventListener('resize', handleResize);
handleResize(); // Initial call

// Service worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Register service worker when implemented
    console.log('Service worker support detected');
  });
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    sendMessage,
    formatTimestamp,
    escapeHTML,
    isDuplicatePost
  };
}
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