import path from 'path';
import fs from 'fs';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'chat.db');
const db = new Database(dbPath);

// Existing messages table
db.prepare(`
    CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_name TEXT NOT NULL,
    sender TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
    )
    `).run();

// New goals table
db.prepare(`
    CREATE TABLE IF NOT EXISTS goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    goal_type TEXT NOT NULL, -- 'habit', 'milestone', 'long_term', 'streak'
    target_days INTEGER,
    start_date INTEGER NOT NULL,
    end_date INTEGER,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
    )
    `).run();

// New goal_progress table
db.prepare(`
    CREATE TABLE IF NOT EXISTS goal_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    goal_id INTEGER NOT NULL,
    date_recorded INTEGER NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (goal_id) REFERENCES goals (id)
    )
    `).run();

// New quotes table
db.prepare(`
    CREATE TABLE IF NOT EXISTS quotes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    quote TEXT NOT NULL,
    category TEXT, -- 'motivation', 'discipline', 'wisdom', 'transformation'
    is_active BOOLEAN DEFAULT TRUE,
    created_at INTEGER NOT NULL
    )
    `).run();

// Insert default quotes
const insertQuote = db.prepare('INSERT OR IGNORE INTO quotes (author, quote, category, created_at) VALUES (?, ?, ?, ?)');

// Jordan Peterson quotes
insertQuote.run('Jordan Peterson', 'Compare yourself to who you were yesterday, not to who someone else is today.', 'self_improvement', Date.now());
insertQuote.run('Jordan Peterson', 'If you are not willing to be a fool, you can\'t become a master.', 'wisdom', Date.now());
insertQuote.run('Jordan Peterson', 'The truth is something that burns. It burns off dead wood. And people don\'t like having the dead wood burnt off, often because they\'re 95% dead wood.', 'truth', Date.now());
insertQuote.run('Jordan Peterson', 'To stand up straight with your shoulders back is to accept the terrible responsibility of life, with eyes wide open.', 'responsibility', Date.now());

// Oliver Burkeman quotes
insertQuote.run('Oliver Burkeman', 'The problem with trying to make time for everything that feels important is that you definitely won\'t have time for everything that feels important.', 'productivity', Date.now());
insertQuote.run('Oliver Burkeman', 'The more you try to manage time, the less you succeed.', 'time_management', Date.now());
insertQuote.run('Oliver Burkeman', 'The capacity to pay attention is a zero-sum game.', 'focus', Date.now());

// Ancient philosophers
insertQuote.run('Marcus Aurelius', 'The happiness of your life depends upon the quality of your thoughts.', 'stoicism', Date.now());
insertQuote.run('Marcus Aurelius', 'You have power over your mind - not outside events. Realize this, and you will find strength.', 'mindfulness', Date.now());
insertQuote.run('Seneca', 'It is not the man who has too little, but the man who craves more, that is poor.', 'contentment', Date.now());
insertQuote.run('Seneca', 'Sometimes even to live is an act of courage.', 'resilience', Date.now());
insertQuote.run('Epictetus', 'It\'s not what happens to you, but how you react to it that matters.', 'perspective', Date.now());
insertQuote.run('Epictetus', 'Man is not worried by real problems so much as by his imagined anxieties about real problems.', 'anxiety', Date.now());

const insertStmt = db.prepare('INSERT INTO messages (group_name, sender, message, created_at) VALUES (?,?,?,?)');
const selectRecentStmt = db.prepare('SELECT id, group_name, sender, message, created_at FROM messages where group_name = ? ORDER BY created_at DESC LIMIT ?');

// Goal-related prepared statements
const insertGoalStmt = db.prepare('INSERT INTO goals (user_id, title, description, goal_type, target_days, start_date, end_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
const getUserGoalsStmt = db.prepare('SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC');
const updateGoalStmt = db.prepare('UPDATE goals SET title = ?, description = ?, updated_at = ? WHERE id = ? AND user_id = ?');
const deleteGoalStmt = db.prepare('DELETE FROM goals WHERE id = ? AND user_id = ?');
const insertProgressStmt = db.prepare('INSERT INTO progress (goal_id, date_recorded, is_completed, notes, created_at) VALUES (?, ?, ?, ?, ?)');
const getGoalProgressStmt = db.prepare('SELECT * FROM goal_progress WHERE goal_id = ? ORDER BY date_recorded DESC');
const getRandomQuoteStmt = db.prepare('SELECT * FROM quotes WHERE is_active = 1 ORDER BY RANDOM() LIMIT 1');
const getQuotesByCategoryStmt = db.prepare('SELECT * FROM quotes WHERE category = ? AND is_active = 1 ORDER BY RANDOM() LIMIT 5');

export function saveMessage(group, sender, message , ts = Date.now()){
    insertStmt.run(group, sender || 'anonymous', message, ts );
}

export function getRecentMessages(group, limit = 100){
    const rows = selectRecentStmt.all(group, limit);
    return rows.reverse();
}

// Goal functions
export function createGoal(userId, title, description, goalType, targetDays, startDate, endDate) {
    const now = Date.now();
    return insertGoalStmt.run(userId, title, description, goalType, targetDays, startDate, endDate, now, now);
}

export function getUserGoals(userId) {
    return getUserGoalsStmt.all(userId);
}

export function updateGoal(id, userId, title, description) {
    return updateGoalStmt.run(title, description, Date.now(), id, userId);
}

export function deleteGoal(id, userId) {
    return deleteGoalStmt.run(id, userId);
}

export function addGoalProgress(goalId, dateRecorded, isCompleted, notes) {
    return insertProgressStmt.run(goalId, dateRecorded, isCompleted, notes, Date.now());
}

export function getGoalProgress(goalId) {
    return getGoalProgressStmt.all(goalId);
}

// Quote functions
export function getRandomQuote() {
    return getRandomQuoteStmt.get();
}

export function getQuotesByCategory(category) {
    return getQuotesByCategoryStmt.all(category);
}

export { dbPath };