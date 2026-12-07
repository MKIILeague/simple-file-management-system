# Master Prompts — Simple File Management System

Use these structured prompts step-by-step with your AI coding assistant (ChatGPT, GitHub Copilot, Claude, Gemini, etc.).

> **Important Tip for the Assessment:** Save **2–3 prompts** you use from this file, along with the AI's output and any changes you made, so you can document them in the required **Development Process** section of your `README.md`.

---

## Prompt 1: Backend REST API (Node.js + Express + SQLite)
Use this to generate your backend server and database layer.

```text
Act as a senior Node.js developer. I am building a Simple File Management System (text-based notes CRUD app) using Node.js, Express, and SQLite (using better-sqlite3 or sqlite3).

Please generate the code for:
1. `backend/db.js`: Initializes a SQLite database (`notes.db`) and creates a `notes` table if it doesn't exist with columns: `id` (INTEGER PRIMARY KEY AUTOINCREMENT), `title` (TEXT NOT NULL), `content` (TEXT NOT NULL), `created_at` (DATETIME DEFAULT CURRENT_TIMESTAMP), and `updated_at` (DATETIME DEFAULT CURRENT_TIMESTAMP).
2. `backend/routes/notes.js`: RESTful CRUD routes:
   - GET /api/notes (ordered by updated_at DESC)
   - GET /api/notes/:id
   - POST /api/notes (validate that title and content are non-empty)
   - PUT /api/notes/:id (update title, content, and updated_at)
   - DELETE /api/notes/:id
3. `backend/server.js`: Sets up Express, CORS, JSON body parsing, mounts the routes, includes basic error handling, and listens on `process.env.PORT || 3000`.

Use modern ES6+ JavaScript (async/await where appropriate), clean error responses with proper HTTP status codes (200, 201, 400, 404, 500), and keep the code beginner-friendly and well-commented.
```

---

## Prompt 2: Frontend API Service (Vue.js + ES6+ `async/await`)
Use this after scaffolding your Vue 3 project to create a clean API layer.

```text
Act as a senior Vue.js developer. I have a Vue 3 (JavaScript, Vite) frontend that connects to an Express REST API for managing text notes.

Create a reusable API service file `frontend/src/services/api.js` using native `fetch` and ES6+ `async/await`.
Requirements:
- Read the base URL from `import.meta.env.VITE_API_URL || 'http://localhost:3000/api'`.
- Export functions: `getNotes()`, `createNote(note)`, `updateNote(id, note)`, and `deleteNote(id)`.
- Include proper error handling that throws readable error messages if `response.ok` is false.
```

---

## Prompt 3: Core Vue.js UI & CRUD Components
Choose **Option A (Clean Minimal UI)** or **Option B (Fancy Modern UI)** in the prompt below.

```text
Act as a senior Vue.js UI developer. Help me build the frontend for a Simple File Management System (text-based notes app) using Vue 3 Composition API (`<script setup>`), JavaScript, and Tailwind CSS.

Requirements:
1. `App.vue`: Main layout that fetches notes on mount, handles loading/error states, and coordinates creating, editing, and deleting notes via `src/services/api.js`.
2. `NoteForm.vue`: A form with Title and Content inputs that supports both creating a new note and editing an existing note (with a Cancel button when editing).
3. `NoteCard.vue`: Displays a note's title, content preview, formatted last-updated date, and Edit / Delete buttons.
4. `DeleteModal.vue`: A confirmation modal that asks the user to confirm before deleting a note.

Design Style: [Choose ONE: "Clean, minimal, Notion-inspired UI with generous whitespace" OR "Modern, vibrant UI with subtle gradients, glassmorphism cards, smooth Vue <TransitionGroup> animations, and hover micro-interactions"].

Ensure the layout is fully responsive for mobile and desktop screens.
```

---

## Prompt 4: UI Polish & User Experience (Optional Enhancement)
Use this once CRUD works to make your app stand out.

```text
Review my Vue 3 notes application and suggest small, high-impact UX improvements without adding heavy dependencies:
1. A real-time search bar to filter notes by title or content on the frontend.
2. A simple toast notification component for success/error feedback (e.g., "Note saved", "Note deleted").
3. A friendly empty state when no notes exist yet.

Provide clean Vue 3 (`<script setup>`) and Tailwind CSS code for these additions.
```

---

## Prompt 5: Docker Setup (Optional Bonus)
Use this if you want to include the optional Docker bonus.

```text
Create a simple Docker setup for my full-stack Vue 3 + Node.js/Express + SQLite app:
1. `backend/Dockerfile` to run the Express API on port 3000.
2. `frontend/Dockerfile` to build and serve the Vite Vue app (or run dev server for local testing).
3. A root `docker-compose.yml` that runs both services together, persists the SQLite database using a volume, and passes the `VITE_API_URL` environment variable to the frontend.
```

---

## Prompt 6: Deployment Checklist & Troubleshooting
Use this on Day 4 when deploying to the web.

```text
I am deploying my full-stack Vue 3 (Vite) + Node.js/Express + SQLite app.
- Backend will be hosted on [Render / Railway].
- Frontend will be hosted on [Vercel / Netlify].

Give me a concise step-by-step deployment checklist covering:
1. Required environment variables (`PORT`, `VITE_API_URL`).
2. Configuring CORS in Express so the deployed frontend can communicate with the backend.
3. Common pitfalls (like SQLite ephemeral storage on free tiers or missing start scripts in `package.json`) and how to handle them.
```

---

## Prompt 7: README "Development Process" Formatter
Use this at the end to polish your AI usage log for the recruiters.

```text
Help me write the "Development Process" section for my `README.md` based on my real experience building this app. Format it clearly with 3 examples, each containing:
- **Prompt:** [Insert the prompt I used]
- **AI Output:** [Brief summary of what the AI generated]
- **Modifications & Verification:** [How I tested it and what I changed]
- **Why I Made These Changes:** [My reasoning]

Here are my raw notes for the 3 examples:
1. [Paste your rough notes for Example 1]
2. [Paste your rough notes for Example 2]
3. [Paste your rough notes for Example 3]
```