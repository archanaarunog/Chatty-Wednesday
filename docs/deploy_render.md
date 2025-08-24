# Deploying Chatty Wednesday to Render

This document describes deploying the Chatty Wednesday app (frontend + Node/Socket.IO backend) to Render.com (free tier available without a credit card in some regions). It includes required code checks, local testing steps, and quick Render setup steps.

IMPORTANT: Render's free web services may sleep after a period of inactivity (similar to Replit). For always-on production use, choose a paid plan.

## 0. Preconditions
- Codebase serves static frontend from `code/` folder and server entry is `server/app.js`.
- `package.json` has a start script: `"start": "node server/app.js"`.
- Server binds to `process.env.PORT` and `0.0.0.0` (already set in this repo).

## 1. Test locally

```bash
# install deps
npm install
# run locally
PORT=6810 npm start
# open http://localhost:6810
```

## 2. Create a Render Web Service
1. Sign up or sign in at https://render.com
2. Click "New" -> "Web Service"
3. Connect your GitHub account and choose the `Chatty-Wednesday` repository
4. Configure the service:
   - Name: chattywednesday
   - Branch: v1.0.0 (or main)
   - Root Directory: leave blank (project root)
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `Node` (select version if needed)
5. Click "Create Web Service"

Render will build and deploy. It will provide a public URL (e.g., `https://chattywednesday.onrender.com`).

## 3. Notes about Socket.IO and CORS
- Because the server serves static files and Socket.IO from the same origin, the client `io()` call will work without changes.
- If you host frontend separately, set Socket.IO client to `io('https://your-backend')` and restrict CORS in `server/app.js`.

## 4. Environment variables and secrets
- In Render dashboard, set env vars under "Environment" -> "Environment Variables".

## 5. Persistence
- Render services have ephemeral filesystem. Use managed DB for persistence (Supabase, Render Postgres, Neon).

## 6. Logs and troubleshooting
- View logs from Render dashboard or use Render CLI.

---

If you want, I can:
- Create `docs/deploy_render.md` (done),
- Remove or modify Fly-specific files and docs in the repo (I can remove `docs/deploy_fly.md` or mark it deprecated),
- Prepare a one-click Render setup (rename branch to main if Render expects main), or
- Run commands to push and create a Render service (requires your Render account actions).
