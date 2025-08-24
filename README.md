# Chatty Wednesday

A website for private group conversations, built with pure HTML, CSS, JavaScript, Node.js (Express), and Socket.io.

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Start the server:
   ```bash
   node server/app.js
   ```
3. Open your browser:
   - Locally: http://localhost:6810 (project default)
   - Deployed (v1.0.0): https://chatty-wednesday.onrender.com/

## Folder Structure

- `code/` - Frontend (HTML, CSS, JS)
- `server/` - Backend (Express app)
- `docs/` - Documentation

## Requirements & Vision
See `docs/system_requirements.md` for full details.

## Run the project locally

> Live demo (v1.0.0): https://chatty-wednesday.onrender.com/

Follow these steps to clone the repository, install dependencies, run the server locally (uses port 6810 by default), and push changes back to GitHub.

1. Clone the repository

```bash
# Replace with your fork or the original repo URL
git clone https://github.com/archanaarunog/Chatty-Wednesday.git
cd Chatty-Wednesday
```

2. Install dependencies

```bash
# macOS (zsh) / Linux
npm install
```

3. Run the server locally

The project default port is 6810. You can override it via the PORT environment variable.

```bash
# Start using the default in package.json (node server/app.js)
# From project root
PORT=6810 npm start

# Then open http://localhost:6810 in your browser
```

Live demo (v1.0.0): https://chatty-wednesday.onrender.com/

4. Make changes, commit and push

```bash
# Create a feature branch
git checkout -b my-feature-branch

# Stage and commit changes
git add .
git commit -m "Describe your change"

# Push branch to origin
git push origin my-feature-branch
```

5. (Optional) Merge to main / open PR

- Open a Pull Request on GitHub from your branch into `v1.0.0` (or `main` depending on your workflow).

## Features (summary)
- Real-time group chat using Socket.IO (WebSocket fallback supported).
- Message feed rendered as post-style cards with timestamps and author metadata.
- Input validation and profanity filtering (`bad-words` package).
- Simple group creation/join API with in-memory group membership tracking.
- Local persistence of messages via the lightweight `better-sqlite3` adapter (data stored in `data/chat.db`) for demo persistence.
- Frontend served from `code/` directory (HTML/CSS/JS) and served by the same Node server for same-origin Socket.IO.
- Configurable via environment variables (e.g., `PORT`, any secrets set via host provider).

## Backend & data (how it works)
- Server: Node.js + Express provides REST endpoints and serves static files.
- Realtime: Socket.IO attached to the same HTTP server handles room joins (`socket.join(groupName)`) and broadcasting messages (`socket.to(groupName).emit(...)`). The client connects with `io()` (same origin) so no hardcoded host is required.
- Persistence: Messages are saved using `better-sqlite3` through utility functions in `server/db.js` (reads/writes to `data/chat.db`). This keeps the demo lightweight and file-based. Note: filesystem on many hosts (Render, Fly) is ephemeral — for durable storage use a managed database (Supabase, Neon, Postgres on Render/Railway).
- Security & config: Server reads `process.env.PORT` for binding. Socket.IO CORS is enabled in code for flexible hosting during demos; in production you should restrict origins.

## Where to put docs
- Short summary and quickstart belong in `README.md` (this file) so new contributors can get started fast.
- Longer deployment, architecture notes, migration steps, and history are better in `docs/` (already present). See `docs/deploy_render.md` and `docs/system_requirements.md` for deployment and system notes.

## Project history / evolution (brief)
- v0.1 — Original static demo: a purely frontend HTML/JS chat UI (no backend), messages were transient and stored in page memory.
- v0.2 — Added a Node/Express backend and Socket.IO for real-time messaging; messages flowed via WebSockets but were still ephemeral (in-memory).
- v0.3 — Introduced server-side persistence via SQLite (`better-sqlite3`) to store recent messages on disk and support chat history on join.
- v0.4 — UI improvements: post-card feed, timestamps, accessibility/contrast fixes, and input UX (Enter to send, button id resilience).
- v1.0.0 — Packaging, docs, and deployment readiness (Render/Fly guidance), graceful shutdown handlers and environment-safe defaults.

For a more detailed changelog and notes, see `docs/` (additions and deployment guides).



