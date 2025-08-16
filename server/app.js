const http = require('http')
const express = require('express');
const path = require('path');
const socketio = require('socket.io');
const app = express();
const server = http.createServer(app)
const io = socketio(server);
const groups = {};
// groups = { sample data
//     "groupName": {
//         password: "groupPassword",
//         members: []
//     }
// }
const db = require('./db');
const Filter = require('bad-words');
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
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


