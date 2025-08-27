# v1.2.0 - Planned Tasks (pointwise)

These tasks are scoped for the `v1.2.0` development branch (built on top of `v1.0.0`). Work in small, verifiable increments and open a PR for each completed item.
## v1.2.0 - Planned Tasks (pointwise)

These tasks are scoped for the `v1.2.0` development branch (built on top of `v1.0.0`). Work in small, verifiable increments and open a PR for each completed item.

UI & Quick-Join
- [ ] Add an `Info` / `Help` button on the login page (label: `Info` / `About` / `Help`) that opens a small panel.
- [ ] Panel content: short site introduction, quick instructions, and a pre-filled quick-join form for `Chatty Wednesday` (password: `fleabag`).
- [ ] Implement the quick-join flow: clicking a `Join` inside the panel joins the default group and redirects to chat.

Content & Moderation
- [ ] Add client-side profanity filter (basic word list) that warns users before posting.
- [ ] Add server-side validation & sanitization for messages and join input.
- [ ] Add a short usage notice in the Info panel: no foul language, no personal data; explain enforcement and reporting.

Security & Privacy
- [ ] Rate-limit message posting per user per minute to reduce abuse.
- [ ] Store only hashed or minimal metadata for moderation (do not log personal messages in plain text; keep history short).
- [ ] Add server-side censorship option (replace banned words) and admin flagging endpoint.

UX & Accessibility
- [ ] Render messages as cards with author and timestamp (date + time).
- [ ] Keyboard shortcuts: Enter to send, Esc to close Info panel, focus management on open.
- [ ] Add ARIA labels for the Info panel and join controls; mobile responsive layout tweaks.

Admin & Maintenance (small tools)
- [ ] Add simple admin controls (delete messages, delete groups, remove user) behind a secure route.
- [ ] Add a daily auto-pruner for very old messages (configurable retention days).

Docs & Tests
- [ ] Document Quick-Join feature and Info panel text in `docs/` (policy & privacy notes).
- [ ] Add unit/integration tests for server-side input validation and rate-limiting.

Implementation notes
- Implement features incrementally; prefer server-side controls for security-critical behavior. Discuss moderation and privacy policy before full rollout.

# Project Tasks (condensed)

## Current project snapshot
- `code/index.html` contains the login inputs (`#group_name`, `#group_password`, `#user_name`) and `#join_group` button.
- `index.html` includes an in-page confirmation modal (`#confirm_modal`, `#confirm_text`, `#confirm_yes`, `#confirm_no`), the chat area (`#chat`) with `ul#messages`, `input#msg_input`, `button#send_msg`, and a message banner `#message_box`.
- Frontend `code/js/main.js` handles POST `/api/group`, confirm flow, and redirects to `chat.html?group=...&user=...` on join.
- `code/chat.html` and `code/js/chat.js` exist but need minor additions; server `server/app.js` has socket handlers and basic broadcast behavior.

---

# Phase 1 — Remaining (pending) tasks
These are the high-priority items left to complete Phase 1. Pick one to implement next.

1) Add Back button on chat page
- Add a Back control (button or link) in `code/chat.html` header to return to the join page (`index.html`).

2) Ensure chat client handles history
- Confirm or implement `socket.on('chatHistory', history)` in `code/js/chat.js` and render history when joining a room.

3) Server-side history (in-memory)
- Add per-group `messages` array in `server/app.js`; on each `chatMessage` push `{ sender, message, ts }` and trim to a sensible limit (e.g. 200).
- On `joinGroup`, send recent history to the joining socket with `socket.emit('chatHistory', history)`.

4) Client rendering polish
- Render history and live messages as post-style cards (author, timestamp, body) instead of raw strings.
- Disable send when input empty; autofocus input on chat load; format timestamps.

5) Minimal CSS
- Add minimal styles for modal, post cards and responsive layout in `code/css/main.css`.

6) Manual testing
- Start server, open two tabs, join same group, verify history loads and new posts appear once in other tab(s).

---

# Phase 1 Final To-Do Checklist

- [ ] Manual testing of all chat features (history, live, UI, error handling)
- [ ] Update documentation (MyNotes.md, tasks.md)
- [ ] Security: sanitize user input
- [ ] Final UI polish and mobile responsiveness
- [ ] Add deployment/run instructions

# Phase 2 Preview
- [ ] Support sending messages by pressing Enter
- [ ] Add user-friendly error messages for failed joins and server errors
- [ ] Code cleanup (remove unused code, fix naming)
- [ ] Accessibility and usability checks

# UI Improvement & Theme Tasks (Fleabag-inspired)

- [ ] Add consistent headers and section titles to all pages (Fleabag palette)
- [ ] Implement moving/animated background (CSS gradient or particles)
- [ ] Make chat/content areas fixed and readable over background
- [ ] Add sidebar for user/group info
- [ ] Upgrade login modal: avatar, Fleabag quote, styled buttons
- [ ] Uniform modal/dialog design for confirmations and errors
- [ ] Animated message bubbles and emoji picker in chat input
- [ ] Fun hover/click effects for buttons and cards
- [ ] Responsive/mobile-friendly layout
- [ ] Accessibility: ARIA labels, keyboard navigation

# Next Steps
- We will tackle each UI improvement one by one, starting with headers and background, then login modal, chat layout, and interactivity.



1. delete messages 
2. delete groups 
3. remove person
4. timestamp with date


