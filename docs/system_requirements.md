
# System Requirements & Project Vision: Chatty Wednesday

## Project Overview
Chatty Wednesday is a private conversation web application inspired by the "Fleabag" series' Chatty Wednesday theme. The application is designed to provide a modern, secure, and engaging platform for private group conversations, featuring a rich user experience and thematic design elements.

## Vision & End Goals (v1)
- A fun, visually appealing web app for private group conversations.
- Users can create or join breakout groups (sessions) with a group name and password.
- Each group has its own private chat space; messages are visible only to group members.
- Simple, modern, and responsive UI/UX using custom CSS and HTML.
- Easy deployment to a free cloud platform (Heroku, Vercel, or similar).
- Clear folder structure and documentation.

## Functional Requirements
- Create and join private groups (sessions) with group name and password.
- Real-time messaging within each group (WebSockets or similar).
- Themed interface (Chatty Wednesday/Fleabag).
- User-friendly group/session management.
- Persistent chat history (optional for v1, can be in-memory or file-based).
- Upload messages (text, and optionally images or files if feasible).

## Non-Functional Requirements
- Responsive design (mobile & desktop)
- Secure password handling for group access
- Scalable to support multiple groups/sessions
- Easy deployment and maintenance
- Accessibility best practices

## Out of Scope (for v1)
- Public group chats
- Advanced user authentication (beyond group password)
- File/media sharing (unless prioritized)
- Analytics and admin controls

## Deployment
- Target: Heroku (if available) or Vercel/Render/Netlify as alternatives.

## Success Criteria
- Users can create/join groups and chat privately.
- The site is visually engaging and responsive.
- The app is deployed and accessible online.
- Documentation and folder structure are clear and professional.


## Tech Stack (v1)
- **Frontend:** HTML5, CSS3 (custom, no frameworks for learning), basic JavaScript (for interactivity)
- **Backend:** Node.js with Express
- **Real-time:** Socket.io (for group chat)
- **Deployment:** Heroku (preferred), Vercel, Render, or Netlify (depending on access)
- **Version Control:** Git & GitHub

## UI/UX Approach
- All layouts, themes, and visual effects will be created using pure HTML and CSS (no UI frameworks or libraries).
- CSS Flexbox and Grid will be used for responsive and impressive layouts.
- The goal is to strengthen core web skills and demonstrate what can be achieved with just HTML and CSS.

## Project Plan (Step-by-Step)
1. Set up project structure and version control
2. Build basic HTML/CSS layout for chat and group selection
3. Add backend with Express to serve pages
4. Integrate Socket.io for real-time chat
5. Add group/session logic (create/join with password)
5. Add group/session logic:
   - Store groups and passwords in memory (or file/db)
   - Validate password on join
   - Prompt user for confirmation before creating new group
   - Track group members and session persistence
   - Handle errors (wrong password, duplicate group)
   - Respond to frontend with status for UI updates
6. Polish UI/UX and make responsive
7. Test, document, and deploy

---

## Acceptance Criteria Mapping

- Users can create or join groups with confirmation and password validation
- Groups and members are tracked in backend
- Errors (wrong password, duplicate group) are handled and shown in UI
- Group join status and next steps are displayed in UI
- Real-time chat is available after joining
- The site is visually engaging and responsive
- The app is deployed and accessible online
- Documentation and folder structure are clear and professional




*This document will be updated as requirements evolve.*
