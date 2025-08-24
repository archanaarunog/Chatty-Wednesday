# Deploying Chatty Wednesday to Fly.io

This document describes how to deploy the Chatty Wednesday app (frontend + Node/socket backend) to Fly.io. It includes minimal required code changes, local testing steps, Fly CLI installation, and the exact commands to launch and deploy. Follow the numbered steps.

---

## Overview
- Fly.io runs a small VM that can host a persistent Node process and serve static files. This is appropriate for apps using Socket.IO.
- We will: ensure the Node server listens on `process.env.PORT`, serve static frontend files from the `code/` folder, add a `start` script, and deploy with `flyctl`.

---

## 0. Prerequisites
- Git and your repo pushed (you already have branch `v1.0.0`).
- Node (12+) / npm installed locally to test.
- macOS instructions below; Fly works on Linux/macOS/Windows.

---

## 1. Install Fly CLI (macOS)
Run either (Homebrew preferred):

- Homebrew:

  brew install flyctl

- or install script:

  curl -L https://fly.io/install.sh | sh

After installation run:

  flyctl auth login

This opens a browser to authorize your Fly account (create one if needed).

---

## 2. Minimal code changes (server/app.js)
Open `server/app.js` (or your server entry). Make sure it:

1. Uses `process.env.PORT` and binds `0.0.0.0`.
2. Attaches Socket.IO to the same HTTP server and enables CORS for your domain (or `*` for testing).
3. Serves static files from the `code/` folder so the app is available at the same origin.

Add / confirm these lines (example snippets):

- Listen on the right port:

```js
const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, '0.0.0.0', () => console.log(`Listening ${PORT}`));
```

- Socket.IO CORS (adjust origin in production):

```js
const { Server } = require('socket.io');
const io = new Server(httpServer, { cors: { origin: '*' } });
```

- Serve static frontend (place near where `app` is configured):

```js
const path = require('path');
app.use(express.static(path.join(__dirname, '..', 'code')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'code', 'chat.html'));
});
```

> Note: adjust `chat.html` vs `index.html` depending on how you want the root to behave. You can also serve the entire `code/` folder and let route handling remain client-side.

---

## 3. package.json start script
Make sure `package.json` has a start script so Fly can start your app:

```json
"scripts": {
  "start": "node server/app.js"
}
```

If `server/app.js` is a different file, set that path accordingly.

---

## 4. Local test
Run locally to confirm everything works before deployment:

  PORT=6810 node server/app.js

Open http://localhost:6810 and make sure:
- The chat page loads
- Socket.IO connects (no console errors)

---

## 5. Create Fly app and deploy
From your repo root, run these commands (choose an app name when prompted or pass `--name`):

1) Initialize (creates `fly.toml`):

  flyctl launch --name chattywednesday --no-deploy

2) Deploy:

  flyctl deploy

3) Open the public URL:

  flyctl open

The domain will usually be `https://chattywednesday.fly.dev` (or auto-chosen name). The CLI shows the URL after deploy.

---

## 6. Environment variables & secrets
Set secrets (if needed) via:

  flyctl secrets set KEY=value

Access them in Node via `process.env.KEY`.

---

## 7. Logs and troubleshooting
- View logs:

  flyctl logs --app chattywednesday

- If deploy fails, check the build output in the CLI. Common issues:
  - binary/build dependencies missing (install them in Dockerfile or package.json `postinstall`)
  - server binds to a local-only address — fix by binding `0.0.0.0`

---

## 8. Notes about persistence & scaling
- Fly VMs have ephemeral disk; do not persist important data locally. Use a DB or external store for persistence.
- The free allowance is generous but limited; check Fly pricing/limits for long-term use.

---

## 9. Alternative: single-step quick demo on Replit (free but sleeps)
If you want a fast demo link with minimal setup (no CLI), Replit is easier:
1. Create a Replit account
2. Import the GitHub repo (New Repl → Import from GitHub)
3. Set the run command to: `npm install && node server/app.js`
4. Start the Repl and use the provided URL. Note: free repls sleep after inactivity.

---

# Fly.io deployment (DEPRECATED)

You decided to use Render for deployment instead of Fly.io. This file is kept for history only — do not follow the Fly instructions below.

See `docs/deploy_render.md` for the Render deployment guide and exact commands.

---

## 10. Next steps I can do for you
- Add/modify `server/app.js` to include the static serving and PORT changes.
- Add `start` script to package.json and create a simple `Procfile` if you later want Heroku-style deployment.
- Run the flyctl commands from your machine if you authorize Fly.

Tell me which tasks you want me to do now (I can edit files in the repo for you).
