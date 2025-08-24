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

Notes
- The server serves static files from the `code/` folder and binds to `process.env.PORT` when deployed on a host like Fly.io. Locally the default is 6810.
- If you host frontend and backend separately, update client Socket.IO call (`io()`) to point to your backend URL and update CORS on the server as needed.



