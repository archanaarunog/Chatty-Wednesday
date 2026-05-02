import http from 'http';
import express from 'express';
import path from 'path';
import { Server as SocketIO } from 'socket.io';
import * as db from './db.js';
import { Filter } from 'bad-words';
import { fileURLToPath } from 'url';
const __dirname = fileURLToPath(new URL('.', import.meta.url));
const app = express();
const server = http.createServer(app);
// Enable CORS for Socket.IO so frontend hosted elsewhere can connect
const io = new SocketIO(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});
const groups = {};
const profanityFilter = new Filter();
app.use(express.static(path.join(__dirname, '../code')));
app.use(express.json());

io.on('connection', (socket) => {
    console.log("A user connected");
    socket.on('joinGroup', (groupName) => {
        if (!groupName) return;
        socket.join(groupName);
        const history = db.getRecentMessages(groupName, 100);
        socket.emit('chatHistory', history);

    });

    // single handler for chat messages
    socket.on('chatMessage', (payload) => {
        // payload may be a string (legacy) or an object { groupName, message, sender }
        if (typeof payload === 'string') {
            console.log('Received legacy message:', payload);
            // broadcast legacy string to everyone except the sender
            socket.broadcast.emit('chatMessage', payload);
            return;
        }

        const { groupName, message, sender } = payload || {};
        if (!groupName || !message) {
            console.warn('Invalid chatMessage payload', payload);
            return;
        }

        // Profanity filter
        if (profanityFilter.isProfane(message)) {
            socket.emit('chatMessage', { sender: 'system', message: 'Message blocked due to inappropriate language.', ts: Date.now() });
            return;
        }

        db.saveMessage(groupName, sender || 'anonymous', message, Date.now());

        // broadcast to everyone in the room except the sender to avoid duplicate local echo
        socket.to(groupName).emit('chatMessage', { sender: sender || 'anonymous', message, ts: Date.now() });
    });

    socket.on('disconnect', () => {
        console.log("A user is disconnected")
    });
});



app.post('/api/group', (req, res) => {
    const { groupName, groupPassword, confirmCreate } = req.body;
    // res.json({message: `Joined Group:  ${groupName}`});
    // Check if group exists in memory only not in DB
    if (groupName in groups || db.getRecentMessages(groupName, 1).length > 0) {
        if (!(groupName in groups)) {
            groups[groupName] = {
                password: groupPassword || '', // You may want to prompt for password or handle this better
                members: ["anonymous"]
            };
        }
        if (groupPassword == groups[groupName].password) {
            if (!groups[groupName].members.includes("anonymous")) {
                groups[groupName].members.push("anonymous");
            }
            res.json({ status: 'success', message: `Joined group: ${groupName}` });
        }
        else {
            res.json({ status: 'error', message: 'Incorect passwords.' });
        }
    }

    else {
        if (confirmCreate) {
            if (groupName in groups) {
                res.json({ status: 'error', message: 'Group name already exists. ' });
            }
            groups[groupName] = {
                password: groupPassword,
                members: ["anonymous"]
            };
            res.json({ status: 'success', message: `Group '${groupName}' created and joined. ` });
        } else {
            res.json({ status: 'confirm', message: "Group does not exist. Do you want to create a new group?" });
        }
    }

})
// API endpoints for goals
app.get('/api/goals/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const goals = db.getUserGoals(userId);
        res.json({ success: true, goals });
    } catch (error) {
        console.error('Error fetching goals:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch goals' });
    }
});

app.post('/api/goals', (req, res) => {
    try {
        const { userId, title, description, goalType, targetDays, startDate, endDate } = req.body;

        if (!userId || !title || !goalType) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const result = db.createGoal(userId, title, description, goalType, targetDays, startDate, endDate);
        res.json({ success: true, goalId: result.lastInsertRowid });
    } catch (error) {
        console.error('Error creating goal:', error);
        res.status(500).json({ success: false, error: 'Failed to create goal' });
    }
});

app.put('/api/goals/:goalId', (req, res) => {
    try {
        const { goalId } = req.params;
        const { userId, title, description } = req.body;

        if (!userId || !title) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const result = db.updateGoal(goalId, userId, title, description);
        if (result.changes > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false, error: 'Goal not found or unauthorized' });
        }
    } catch (error) {
        console.error('Error updating goal:', error);
        res.status(500).json({ success: false, error: 'Failed to update goal' });
    }
});

app.delete('/api/goals/:goalId', (req, res) => {
    try {
        const { goalId } = req.params;
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, error: 'Missing userId' });
        }

        const result = db.deleteGoal(goalId, userId);
        if (result.changes > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false, error: 'Goal not found or unauthorized' });
        }
    } catch (error) {
        console.error('Error deleting goal:', error);
        res.status(500).json({ success: false, error: 'Failed to delete goal' });
    }
});

// Goal progress endpoints
app.post('/api/goals/:goalId/progress', (req, res) => {
    try {
        const { goalId } = req.params;
        const { dateRecorded, isCompleted, notes } = req.body;

        const result = db.addGoalProgress(goalId, dateRecorded, isCompleted, notes);
        res.json({ success: true, progressId: result.lastInsertRowid });
    } catch (error) {
        console.error('Error adding progress:', error);
        res.status(500).json({ success: false, error: 'Failed to add progress' });
    }
});

app.get('/api/goals/:goalId/progress', (req, res) => {
    try {
        const { goalId } = req.params;
        const progress = db.getGoalProgress(goalId);
        res.json({ success: true, progress });
    } catch (error) {
        console.error('Error fetching progress:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch progress' });
    }
});

// Quotes endpoints
app.get('/api/quotes/random', (req, res) => {
    try {
        const quote = db.getRandomQuote();
        if (quote) {
            res.json({ success: true, quote });
        } else {
            res.status(404).json({ success: false, error: 'No quotes available' });
        }
    } catch (error) {
        console.error('Error fetching random quote:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch quote' });
    }
});

app.get('/api/quotes/category/:category', (req, res) => {
    try {
        const { category } = req.params;
        const quotes = db.getQuotesByCategory(category);
        res.json({ success: true, quotes });
    } catch (error) {
        console.error('Error fetching quotes by category:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch quotes' });
    }
});

// Use non-privileged default port for local runs; production will use process.env.PORT
const PORT = process.env.PORT || 6810;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port:${PORT}`);
});

// Graceful shutdown handlers
const shutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down...`);
  try {
    io.close(() => console.log('Socket.IO closed'));
  } catch (e) {
    console.warn('Error closing Socket.IO', e);
  }
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
  // Force exit if shutdown hangs
  setTimeout(() => {
    console.error('Forcing shutdown');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  shutdown('uncaughtException');
});


