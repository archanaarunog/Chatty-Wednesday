# HTML Notes

- `<!DOCTYPE html>` is used at the top of an HTML file to specify the document type. use html 5 for documetn
- `</html>` is the closing tag for the HTML document.

## Void Elements in HTML

- Void elements do not have any content and do not require a closing tag.
- They are also called self-closing or empty elements.

**Common void elements:**
- `<br>`
- `<img>`
- `<hr>`
- `<input>`
- `<meta>`
- `<link>`

## Types of selectors 
- Universal selectors 
- Type selectors
- ID selectors
- class selectors 
- combination selectors
- psudo selector


**1. Universal Selector**
- Selects all elements.
```css
* {
  margin: 0;
  padding: 0;
}
```

**2. Type Selector**
- Selects all elements of a specific type/tag.
```css
h1 {
  color: blue;
}
```

**3. Class Selector**
- Selects all elements with a specific class.
```css
.myClass {
  background: yellow;
}
```

**4. ID Selector**
- Selects the element with a specific ID.
```css
#myId {
  border: 1px solid black;
}
```

**5. Combinational Selectors**
- Select elements based on their relationship.

  - **Descendant Selector**
    ```css
    div p {
      color: green;
    }
    ```
  - **Child Selector**
    ```css
    ul > li {
      list-style-type: square;
    }
    ```
  - **Adjacent Sibling Selector**
    ```css
    h2 + p {
      margin-top: 0;
    }
    ```
  - **General Sibling Selector**
    ```css
    h2 ~ p {
      color: gray;
    }
    ```

**6. Pseudo Selectors**
- Select elements based on state or position.

  - **Pseudo-class**
    ```css
    a:hover {
      color: red;
    }
    input:focus {
      border-color: blue;
    }
    ```
  - **Pseudo-element**
    ```css
    p::first-line {
      font-weight: bold;
    }

---

## Express & Node.js Basics

- Express is a Node.js library to create web servers easily.
- You create an app with:
  ```js
  const express = require('express');
  const app = express();
  ```
- To set up a POST API endpoint:
  ```js
  app.post('/api/group', (req, res) => {
    // This code runs when the frontend sends data to /api/group
    // You can access sent data with req.body
    res.json({ message: 'Received!' });
  });
  ```
- The frontend can send data to this endpoint using fetch:
  ```js
  fetch('/api/group', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ groupName, groupPassword })
  });
  ```

## Socket.io (Real-time)

- Purpose: add real-time, two-way communication (WebSocket) to your app so group members can exchange chat messages instantly.

- Install:
```sh
npm install socket.io
```

- Server (example additions to `server/app.js`):
```js
// create HTTP server and attach socket.io
const http = require('http');
const server = http.createServer(app);
const socketio = require('socket.io');
const io = socketio(server);

io.on('connection', (socket) => {
  console.log('A user connected');

  // join a room (group)
  socket.on('joinGroup', (groupName) => {
    socket.join(groupName);
  });

  // receive chat message and broadcast to the group
  socket.on('chatMessage', ({ groupName, message }) => {
    io.to(groupName).emit('chatMessage', message);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

// start server (replace app.listen with server.listen)
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
```

- Client (include script and usage in `code/index.html` / `code/js/main.js`):
  - Add this before your main script in `index.html`:
    ```html
    <script src="/socket.io/socket.io.js"></script>
    <script src="js/main.js"></script>
    ```
  - In `main.js` (basic usage):
    ```js
    const socket = io();

    // after user successfully joins a group (via your POST /api/group flow)
    socket.emit('joinGroup', groupName);

    // send a chat message
    socket.emit('chatMessage', { groupName, message: 'Hello everyone' });

    // receive messages
    socket.on('chatMessage', (message) => {
      // append message to chat UI
      console.log('New message:', message);
    });
    ```

- Notes and tips:
  - You do NOT replace Express with Socket.io. Keep Express for HTTP APIs and static files; attach Socket.io to the same server to add real-time features.
  - The client library is served automatically at `/socket.io/socket.io.js` by the Socket.io server — no manual download required.
  - `socket.emit` sends custom events over WebSocket (or fallbacks). This is not an HTTP method (POST/GET/PUT).
  - Use Socket.io "rooms" (socket.join) to scope broadcasts to a group.
  - Consider tracking connected sockets/users in your `groups` structure if you need presence or to clean up on disconnect.

This section supplements the existing Express notes with concrete Socket.io setup and example code.

## Architecture (components)

```
[Browser / Client]
  index.html
    ├─ /socket.io/socket.io.js    (served by Socket.io)
    └─ js/main.js                 (your frontend application)
        ├─ fetch POST /api/group  (HTTP -> Express API)
        └─ socket = io()          (WebSocket via Socket.io client)

            ↑ WebSocket / HTTP
            |
            |
[Node Server]
  server = http.createServer(app)    <-- app = express()
     ├─ Express routes (app.post('/api/group', ...))   <-- handles HTTP POST JSON
     └─ Socket.io attached to server (const io = socketio(server))
           ├─ io.on('connection', socket => { ... })
           ├─ socket.on('joinGroup', ...)    <-- add socket to room
           └─ socket.on('chatMessage', ...)  <-- broadcast to room
```

## Sequence: Join group then chat (step-by-step)

```
1) User clicks "Join Group" in browser
   - main.js sends POST /api/group { groupName, groupPassword } (HTTP)

2) Server (Express) /api/group handler
   - Validates group and password
   - Responds with JSON: {status: 'success'|'confirm'|'error', message: '...'}

3) Browser receives response
   - If 'confirm' -> ask user and optionally POST again with confirmCreate:true
   - If 'success' -> show success and proceed to realtime

4) Browser establishes Socket.io connection (if not already connected)
   - const socket = io();  triggers WebSocket handshake with server
   - Server io.on('connection', ...) fires

5) Browser tells server which group to join
   - socket.emit('joinGroup', groupName)
   - Server socket.join(groupName) adds socket to a room

6) Sending a chat message
   - Browser: socket.emit('chatMessage', { groupName, message })
   - Server receives event and runs: io.to(groupName).emit('chatMessage', message)
   - All sockets in that room receive 'chatMessage'

7) Browser receives message
   - socket.on('chatMessage', message => { append to UI })

Notes:
- HTTP (Express) is used for non-real-time APIs (group management, persistence).
- Socket.io (WebSocket) is used for low-latency, real-time events (chat messages, presence).
- Both coexist on the same server: Express handles REST, Socket.io handles events.
```

## Socket events: `chatHistory` and `chatMessage` (clarification)

- `chatHistory` (server -> client)
  - Emitted by the server when a socket joins a group/room.
  - Purpose: deliver recent posts so the joining client can render history immediately.
  - Typical server location: inside `io.on('connection', socket => { socket.on('joinGroup', groupName => { ... socket.emit('chatHistory', history) }) })`.
  - Client handling: `socket.on('chatHistory', history => { /* render history */ })`.

- `chatMessage` (client -> server -> other clients)
  - Emitted by a client when the local user sends a message: `socket.emit('chatMessage', { groupName, message, sender })`.
  - Server receives it, optionally persists it (DB or memory), and broadcasts to other members of the room:
    - `db.saveMessage(...)`
    - `socket.to(groupName).emit('chatMessage', post)`
  - Other clients handle `socket.on('chatMessage', post => { /* render post */ })`.

### When and where these are called (quick flow)
- Client join flow:
  1. Client navigates to chat page and connects: `const socket = io()`
  2. Client asks to join: `socket.emit('joinGroup', group)`
  3. Server handles join, reads recent messages and sends them: `socket.emit('chatHistory', history)`
  4. Client receives `chatHistory` and renders posts in order

- Sending/receiving messages:
  1. Local user types and clicks Send -> client: `socket.emit('chatMessage', { groupName, message, sender })`
  2. Server receives event, persists (optional), and broadcasts to others: `socket.to(groupName).emit('chatMessage', post)`
  3. Other clients receive `chatMessage` and render the incoming post

### ASCII sequence diagram (simplified)

Client A -> Server: POST /api/group (join/create)  
Client A -> Server: socket.emit('joinGroup', group)  
Server -> Client A: socket.emit('chatHistory', [...recent posts...])  
Client A: render history  

Client A -> Server: socket.emit('chatMessage', { group, message, sender })  
Server -> DB: save message (optional)  
Server -> Clients in group (except sender): emit 'chatMessage' with post  
Client B: socket.on('chatMessage') -> render post

### How to add a new realtime feature (repeatable checklist)
When you want to add a new realtime capability (example: message edit, reaction, presence), follow this small repeatable flow:

1. Design the event/API
   - Choose either an HTTP API (Express route) or a Socket.io event name (e.g. `editMessage`, `reactMessage`, `userTyping`).
   - Define payload shape (fields, required/optional).

2. Server: implement handler
   - For HTTP: add `app.post('/api/feature', ...)` that validates, persists (DB), and optionally emits sockets.
   - For Socket: add `socket.on('eventName', payload => { validate; persist; socket.to(room).emit('eventName', response) })`.

3. Persistence (if needed)
   - Decide where to store data (in-memory for prototype, SQLite/Postgres/Mongo for durability).
   - Implement `saveX()` and `loadX()` helpers in `server/db.js` or a model layer.

4. Client: wire UI and socket handlers
   - Send event from client when user acts: `socket.emit('eventName', payload)` or POST to HTTP route.
   - Listen for `socket.on('eventName', data => { update UI })` and update the DOM.

5. Test & iterate
   - Manual test with two browser tabs: perform the action in one tab and verify the other sees the change.
   - Add simple unit/integration tests if possible.

Notes:
- Keep event names clear and payloads versionable.
- Prefer `socket.to(room)` for broadcasts so sender does not get a duplicate (append local UI immediately instead).
- Validate and sanitize all inputs before persisting or emitting.

Add this section to your notes so future feature work follows the same predictable steps.

# Phase 2 Features
- Allow sending messages by pressing Enter in the chat input field (keyboard shortcut).

# What is a Test Plan?

A test plan documents the strategy, scope, approach, resources, and schedule for intended testing activities. It helps ensure all features and requirements are verified before release.

## Typical Contents of a Test Plan

1. **Introduction & Scope**
   - Purpose of the test plan
   - Features and components to be tested
   - Out-of-scope items

2. **Test Strategy & Approach**
   - Types of testing (manual, automated, functional, non-functional)
   - Tools and frameworks used

3. **Test Scenarios & Cases**
   - Detailed scenarios and step-by-step test cases
   - Expected results

4. **Test Data**
   - Sample data, user accounts, edge cases

5. **Environment & Setup**
   - Hardware, software, network requirements
   - Setup instructions

6. **Roles & Responsibilities**
   - Who will perform the tests
   - Review and approval process

7. **Schedule & Milestones**
   - Timeline for testing phases
   - Key deliverables

8. **Defect Management**
   - How bugs/issues will be tracked and reported

9. **Reporting & Metrics**
   - How results will be documented and shared

10. **Risks & Mitigation**
    - Known risks and how to address them

11. **Sign-off Criteria**
    - What constitutes successful completion of testing


