// LifeQuest - Goal Setting & Accountability App
// Main application logic

class LifeQuestApp {
    constructor() {
        this.currentUser = this.getCurrentUser();
        this.currentTheme = localStorage.getItem('theme') || 'minimalist';
        this.currentSection = 'goals';
        this.goals = [];
        this.quotes = [];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.loadGoals();
        this.loadDailyQuote();
        this.updateUI();
    }

    getCurrentUser() {
        // For now, use a simple identifier
        // In a real app, this would be proper authentication
        let userId = localStorage.getItem('userId');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('userId', userId);
        }
        return userId;
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.closest('.nav-btn').dataset.section);
            });
        });

        // Theme switching
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTheme(e.target.dataset.theme);
            });
        });

        // Goal creation
        document.getElementById('add-goal-btn').addEventListener('click', () => {
            this.showGoalModal();
        });

        document.getElementById('close-modal').addEventListener('click', () => {
            this.hideGoalModal();
        });

        document.getElementById('cancel-goal').addEventListener('click', () => {
            this.hideGoalModal();
        });

        document.getElementById('goal-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createGoal();
        });

        // Quotes
        document.getElementById('new-quote-btn').addEventListener('click', () => {
            this.loadDailyQuote();
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterQuotes(e.target.dataset.category);
            });
        });
    }

    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');

        this.currentSection = section;
    }

    switchTheme(theme) {
        document.body.className = `theme-${theme}`;
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;

        // Update theme buttons
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-theme="${theme}"]`).classList.add('active');
    }

    loadTheme() {
        document.body.className = `theme-${this.currentTheme}`;
    }

    async loadGoals() {
        try {
            const response = await fetch(`/api/goals/${this.currentUser}`);
            const data = await response.json();

            if (data.success) {
                this.goals = data.goals;
                this.renderGoals();
                this.updateProgressStats();
            }
        } catch (error) {
            console.error('Error loading goals:', error);
        }
    }

    renderGoals() {
        const goalsGrid = document.getElementById('goals-grid');
        goalsGrid.innerHTML = '';

        if (this.goals.length === 0) {
            goalsGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No goals yet</h3>
                    <p>Start your transformation journey by creating your first goal.</p>
                </div>
            `;
            return;
        }

        this.goals.forEach(goal => {
            const goalCard = this.createGoalCard(goal);
            goalsGrid.appendChild(goalCard);
        });
    }

    createGoalCard(goal) {
        const card = document.createElement('div');
        card.className = 'goal-card';
        card.dataset.goalId = goal.id;

        const startDate = new Date(goal.start_date);
        const endDate = goal.end_date ? new Date(goal.end_date) : null;
        const today = new Date();
        const daysElapsed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
        const daysRemaining = endDate ? Math.max(0, Math.floor((endDate - today) / (1000 * 60 * 60 * 24))) : null;

        card.innerHTML = `
            <div class="goal-header">
                <h3 class="goal-title">${this.escapeHtml(goal.title)}</h3>
                <span class="goal-type ${goal.goal_type}">${this.formatGoalType(goal.goal_type)}</span>
            </div>
            ${goal.description ? `<p class="goal-description">${this.escapeHtml(goal.description)}</p>` : ''}
            <div class="goal-stats">
                <div class="stat">
                    <span class="stat-label">Started</span>
                    <span class="stat-value">${startDate.toLocaleDateString()}</span>
                </div>
                ${daysRemaining !== null ? `
                <div class="stat">
                    <span class="stat-label">Days Left</span>
                    <span class="stat-value">${daysRemaining}</span>
                </div>
                ` : ''}
                <div class="stat">
                    <span class="stat-label">Progress</span>
                    <span class="stat-value">${daysElapsed} days</span>
                </div>
            </div>
            <div class="goal-actions">
                <button class="action-btn complete-btn" onclick="app.markGoalComplete(${goal.id})">
                    ✓ Complete Today
                </button>
                <button class="action-btn edit-btn" onclick="app.editGoal(${goal.id})">
                    ✏️ Edit
                </button>
                <button class="action-btn delete-btn" onclick="app.deleteGoal(${goal.id})">
                    🗑️ Delete
                </button>
            </div>
        `;

        return card;
    }

    formatGoalType(type) {
        const types = {
            'habit': 'Daily Habit',
            'milestone': 'Milestone',
            'long_term': 'Long-term',
            'streak': 'Streak'
        };
        return types[type] || type;
    }

    showGoalModal(goal = null) {
        const modal = document.getElementById('goal-modal');
        const form = document.getElementById('goal-form');

        if (goal) {
            // Edit mode
            document.getElementById('goal-title').value = goal.title;
            document.getElementById('goal-description').value = goal.description || '';
            document.getElementById('goal-type').value = goal.goal_type;
            document.getElementById('target-days').value = goal.target_days || '';
            modal.dataset.editGoalId = goal.id;
        } else {
            // Create mode
            form.reset();
            delete modal.dataset.editGoalId;
        }

        modal.style.display = 'block';
    }

    hideGoalModal() {
        document.getElementById('goal-modal').style.display = 'none';
    }

    async createGoal() {
        const title = document.getElementById('goal-title').value.trim();
        const description = document.getElementById('goal-description').value.trim();
        const goalType = document.getElementById('goal-type').value;
        const targetDays = document.getElementById('target-days').value;

        if (!title || !goalType) return;

        const goalData = {
            userId: this.currentUser,
            title,
            description,
            goalType,
            targetDays: targetDays ? parseInt(targetDays) : null,
            startDate: Date.now(),
            endDate: targetDays ? Date.now() + (parseInt(targetDays) * 24 * 60 * 60 * 1000) : null
        };

        try {
            const response = await fetch('/api/goals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(goalData)
            });

            const data = await response.json();

            if (data.success) {
                this.hideGoalModal();
                this.loadGoals();
                this.showNotification('Goal created successfully!', 'success');
            } else {
                this.showNotification('Failed to create goal: ' + data.error, 'error');
            }
        } catch (error) {
            console.error('Error creating goal:', error);
            this.showNotification('Failed to create goal', 'error');
        }
    }

    async markGoalComplete(goalId) {
        try {
            const response = await fetch(`/api/goals/${goalId}/progress`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    dateRecorded: new Date().toDateString(),
                    isCompleted: true,
                    notes: 'Completed for today'
                })
            });

            const data = await response.json();

            if (data.success) {
                this.showNotification('Goal marked as complete!', 'success');
                this.loadGoals();
            }
        } catch (error) {
            console.error('Error marking goal complete:', error);
        }
    }

    async deleteGoal(goalId) {
        if (!confirm('Are you sure you want to delete this goal?')) return;

        try {
            const response = await fetch(`/api/goals/${goalId}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: this.currentUser })
            });

            const data = await response.json();

            if (data.success) {
                this.loadGoals();
                this.showNotification('Goal deleted successfully', 'success');
            }
        } catch (error) {
            console.error('Error deleting goal:', error);
        }
    }

    async loadDailyQuote() {
        try {
            const response = await fetch('/api/quotes/random');
            const data = await response.json();

            if (data.success) {
                document.getElementById('daily-quote').textContent = `"${data.quote.quote}"`;
                document.getElementById('quote-author').textContent = `- ${data.quote.author}`;
            }
        } catch (error) {
            console.error('Error loading quote:', error);
        }
    }

    async filterQuotes(category) {
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        try {
            let response;
            if (category === 'all') {
                // Load random quotes from different categories
                response = await fetch('/api/quotes/category/wisdom');
            } else {
                response = await fetch(`/api/quotes/category/${category}`);
            }

            const data = await response.json();

            if (data.success) {
                this.renderQuotes(data.quotes);
            }
        } catch (error) {
            console.error('Error loading quotes:', error);
        }
    }

    renderQuotes(quotes) {
        const container = document.getElementById('quotes-container');
        container.innerHTML = '';

        quotes.forEach(quote => {
            const quoteCard = document.createElement('div');
            quoteCard.className = 'quote-card';
            quoteCard.innerHTML = `
                <blockquote class="quote-text">"${this.escapeHtml(quote.quote)}"</blockquote>
                <cite class="quote-author">— ${this.escapeHtml(quote.author)}</cite>
                <span class="quote-category">${this.formatCategory(quote.category)}</span>
            `;
            container.appendChild(quoteCard);
        });
    }

    formatCategory(category) {
        const categories = {
            'wisdom': 'Wisdom',
            'discipline': 'Discipline',
            'transformation': 'Transformation',
            'stoicism': 'Stoicism',
            'mindfulness': 'Mindfulness'
        };
        return categories[category] || category;
    }

    updateProgressStats() {
        const activeGoals = this.goals.filter(g => !g.is_completed).length;
        const todayCompleted = 0; // TODO: Calculate from progress data
        const currentStreaks = 0; // TODO: Calculate streak logic

        document.getElementById('active-goals-count').textContent = activeGoals;
        document.getElementById('today-completed').textContent = todayCompleted;
        document.getElementById('current-streaks').textContent = currentStreaks;
    }

    updateUI() {
        // Update theme buttons
        document.querySelector(`[data-theme="${this.currentTheme}"]`).classList.add('active');

        // Load initial quotes
        this.filterQuotes('all');
    }

    showNotification(message, type = 'info') {
        // Simple notification - could be enhanced with a proper notification system
        alert(message);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new LifeQuestApp();
});

// Export for global access (for onclick handlers)
window.app = app;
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