const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const dataDir = path.join(__dirname, "..", 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'chat.db');
const db = new Database(dbPath);

db.prepare(`
    CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_name TEXT NOT NULL,
    sender TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
    )
    `).run();

const insertStmt = db.prepare('INSERT INTO messages (group_name, sender, message, created_at) VALUES (?,?,?,?)');
const selectRecentStmt = db.prepare('SELECT id, group_name, sender, message, created_at FROM messages where group_name = ? ORDER BY created_at DESC LIMIT ?');


module.exports = {

    // save a message sync the API
    saveMessage(group, sender, message , ts = Date.now()){
        insertStmt.run(group, sender || 'anonymous', message, ts );
    },

    //get recent messages in oldest order 
    getRecentMessages(group, limit = 100){
        const rows = selectRecentStmt.all(group, limit);
        return rows.reverse();
    },

    dbPath
};
