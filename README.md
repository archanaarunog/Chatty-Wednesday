# Chatty Wednesday

A website for private group conversations, built with pure HTML, CSS, JavaScript, Node.js (Express), and Socket.io.

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Start the server:
   ```
   node server/app.js
   ```
3. Open your browser at [http://localhost:6810](http://localhost:6810)

## Folder Structure

- `code/` - Frontend (HTML, CSS, JS)
- `server/` - Backend (Express app)
- `docs/` - Documentation

## Requirements & Vision
See `docs/system_requirements.md` for full details.

## Run the project locally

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

## Branch Details & Feature Plan

This branch (`v1.2.0`) is created from the deployed `v1.0.0` codebase and focuses on adding a details-display feature and related UI/UX improvements.

Primary intent:
- Keep `v1.0.0` intact (production release) and develop new features on `v1.2.0`.

Feature overview for `v1.2.0`:
- Add a small "Info" panel on the login/main page which, when opened, displays a brief site introduction and guidance on how to use the chat.
- Provide a button (label TBD) that opens the panel. Suggested labels: `Info`, `About`, or `Help`.
- Allow joining a default group using the built-in quick-join in the panel. Suggested default group: `Chatty Wednesday` (password: `fleabag`).
- Add UI/UX guardrails and content guidelines (display note about acceptable usage: no foul language, no personal data sharing).
- Plan for security and privacy considerations: input sanitization, server-side filtering, rate limits, and privacy notice. Details to be discussed and implemented during feature work.

Planned small tasks (scoped for v1.2.0):
- [ ] Add the Info/Help button and panel to the login page
- [ ] Implement quick-join workflow that pre-fills the default group and password
- [ ] Add client-side content filtering (basic profanity filter)
- [ ] Add server-side validation and logging for misuse detection
- [ ] UX copy explaining privacy and no-personal-info rules
- [ ] Accessibility checks and responsive tweaks

Notes:
- This README addition is informational only — it does not remove or replace the existing `v1.0.0` release notes.
- Implementation details (filters, storage, privacy) will be discussed and documented in `docs/` before coding.

## Branch Information

### Current Branch: v1.2.0
**Status:** Development Branch  
**Purpose:** New feature development and enhancements

**Features Worked On:**
- Enhanced UI/UX improvements
- Advanced chat functionality
- Performance optimizations
- Code refactoring and cleanup

**Planned Features for v1.2.0:**
- [ ] User authentication system
- [ ] Private messaging capabilities  
- [ ] Chat rooms with custom themes
- [ ] Message history persistence
- [ ] File sharing functionality
- [ ] Emoji and reaction support
- [ ] Mobile responsiveness improvements
- [ ] Advanced admin controls

**Previous Versions:**
- **v1.0.0:** Production-ready deployment with core chat functionality
- **v1.1.0:** Bug fixes and initial feature enhancements

Notes
- The server serves static files from the `code/` folder and binds to `process.env.PORT` when deployed on a host like Fly.io. Locally the default is 6810.
- If you host frontend and backend separately, update client Socket.IO call (`io()`) to point to your backend URL and update CORS on the server as needed.



