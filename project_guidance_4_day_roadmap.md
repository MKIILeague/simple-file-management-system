# Simple File Management System — Project Guide

This guide breaks down the **Intern Full Stack Web Developer Pre-Task** into a clear, actionable plan so you can deliver a polished, working full-stack application within the **4-day deadline**.

---

## 1. Recommended Tech Stack (Fastest & Most Reliable)
To balance speed, simplicity, and the brief's requirements, the recommended stack is:
- **Frontend:** Vue 3 (JavaScript, Vite) + Tailwind CSS (for clean or fancy styling)
- **Backend:** Node.js + Express.js (JavaScript, ES6+ `async/await`)
- **Database:** SQLite (`better-sqlite3` or `sqlite3`) — zero external server setup required
- **Deployment:** Render or Railway (Backend) + Vercel or Netlify (Frontend)
- **Bonus (Optional):** Docker & `docker-compose.yml`
Intern Full Stack Web Developer Pre-Task 🚀
Welcome 🎉
Hello, future teammate! 😄 We’re super excited to have you dive into this pre-task as part of your journey to join our awesome team! This task is designed to showcase your skills in full-stack web development using our current tech stack. Don’t worry—it’s simple, beginner-friendly, and perfect for an intern role. Let’s get hacking! 💻
Submission Details 📬
Submission Method: 📤 Assessment Link (Included in the email)
If you didn't receive links in the email, use: https://hr.sudu.ai/pretask-submission

- Deadline: 4 days from receiving this document. ⏰



Pre-Task: Simple File Management System 📂
Objective: Build a web application for a file management system where users can manage text-based notes (e.g., title and content). The app should demonstrate basic CRUD (Create, Read, Update, Delete) functionality. You can opt for a clean, minimal UI or a fancy, visually stunning design to make it stand out. 🛠️
Requirements
- Frontend: Use Vue.js (JavaScript-based) to create a responsive user interface for managing notes. 🌐
- Backend: Build a RESTful API to handle CRUD operations. Use Node.js with Express (preferred, as it’s lightweight and easy to run) or Java Spring Boot if you’re more familiar with it. ⚙️
- Database: Use SQLite (preferred, as it’s file-based and setup-friendly) or MySQL/Postgres. If using Spring Boot, H2 is okay for in-memory simplicity. 🗄️
- Deployment: Deploy the app (e.g., on Vercel, Heroku, Netlify, or Railway) and share the live URL. 🌟
- Bonus (Optional): Create a Dockerfile or docker-compose to run the application. 🐳
Features
- Create a note with a title and content. ✍️
- View a list of all notes (e.g., in a list, grid, or card-based layout). 📋
- Update an existing note. 🔄
- Delete a note with a confirmation prompt. 🗑️
- UI Options:
  - Minimum UI: A clean, simple interface with a form to add/edit notes and a list to display them. Use basic CSS, Tailwind CSS, or Bootstrap for styling. 🎨
  - Optional Fancy UI: Create a visually stunning, modern interface with animations (e.g., transitions, hover effects), a cohesive color scheme, and premium design elements (e.g., gradients, shadows, micro-interactions). Use libraries like Vuetify, Tailwind CSS, or Animate.css for a polished look.
Tech Stack (Recommended)
- Frontend: Vue.js (required, as it’s our core framework). ✅
- Backend: Java Spring Boot (preferred, as it’s our tech stack) or Node.js/Express (okay for simplicity). 🖥️
- Database: MySQL (preferred) or H2/SQLite (for easy setup). 💾
- Language: JavaScript is a must for frontend and preferred for backend; Java is okay if using Spring Boot. 🧑‍💻
- JS Focus: Demonstrate solid JavaScript fundamentals (e.g., use ES6+ features like async/await for API calls). 
- Design Tools (Optional): For a fancy UI, consider Tailwind CSS, Vuetify, Bootstrap, or animation libraries like Animate.css or GSAP to enhance the design.
AI and Tools Guidance
We encourage using AI tools (e.g., ChatGPT, GitHub Copilot, or design tools like Figma’s AI plugins) for ideas, boilerplate code, or design inspiration. If you opt for a fancy UI, AI can help generate creative layouts, color palettes, or animation code. In your README.md, include a "Development Process" section with 2-3 examples of AI use, including:
- The prompt you gave (e.g., “Generate a Tailwind CSS card layout with hover animations”).
- The AI’s output.
- How you modified or verified it.
- Why you made those changes (e.g., “AI suggested a basic card; I simplified it for a minimal UI” or “I added gradients for a premium look”).
This helps us see your critical thinking and decision-making! 🤖
Tips
- UI Flexibility: Choose a simple UI if you want to focus on functionality, or go for a fancy design to showcase creativity. For a fancy UI, explore modern trends like gradients, neumorphism, or glassmorphism, and add animations for a dynamic feel. Check out Dribbble, Awwwards, or apps like Notion for inspiration. 😎
- Keep Functionality First: Ensure CRUD operations are solid, regardless of UI choice.
- Explore Vue.js Docs: Refer to Vue.js documentation and Express/Spring Boot tutorials for guidance. For design, explore Tailwind CSS docs, Vuetify components, or Animate.css for animations if going fancy. 📚
- Test Thoroughly: Test CRUD operations and UI interactions (e.g., responsiveness, animations if applicable) to ensure a seamless experience. 🧪
- AI for Design (Optional): If pursuing a fancy UI, use AI tools to generate CSS styles, color schemes, or animation code. For example, prompt: “Suggest a Tailwind CSS layout for a note-taking app with a modern, vibrant design.”
- Balance Effort: A simple UI is perfectly fine and won’t impact your evaluation negatively—focus on what showcases your strengths!
All the Best! 🎈
We can’t wait to see your creation, whether it’s sleek and simple or dazzling and fancy! 🤩 If you have any questions, reach out via email or WhatsApp. Good luck, and have a blast coding! 🚀
*(Note: If you are much stronger in Java, you can swap the backend/database for Spring Boot + H2/MySQL.)*

---

## 2. Project Folder Structure
Keep your repository clean and easy for reviewers to navigate:

```text
simple-file-management-system/
├── backend/
│   ├── server.js          # Express app entry point
│   ├── db.js              # SQLite connection & table initialization
│   ├── routes/
│   │   └── notes.js       # CRUD API routes
│   ├── package.json
│   └── Dockerfile         # (Optional bonus)
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js     # Centralized fetch/axios calls (async/await)
│   │   ├── components/
│   │   │   ├── NoteForm.vue
│   │   │   ├── NoteCard.vue
│   │   │   └── DeleteModal.vue
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   └── Dockerfile         # (Optional bonus)
├── docker-compose.yml     # (Optional bonus)
├── .gitignore
└── README.md              # Must include "Development Process" (AI log)
```

---

## 3. RESTful API Contract
Design your backend around these 5 standard endpoints:

| Method | Endpoint | Description | Request Body / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/notes` | Get all notes | Returns JSON array of notes |
| `GET` | `/api/notes/:id` | Get a single note | Returns single note object or `404` |
| `POST` | `/api/notes` | Create a new note | Body: `{ "title": "...", "content": "..." }` → Returns `201` |
| `PUT` | `/api/notes/:id` | Update an existing note | Body: `{ "title": "...", "content": "..." }` → Returns `200` |
| `DELETE` | `/api/notes/:id` | Delete a note | Returns `200` or `204` |

**Database Schema (`notes` table):**
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `title`: TEXT NOT NULL
- `content`: TEXT NOT NULL
- `created_at`: DATETIME DEFAULT CURRENT_TIMESTAMP
- `updated_at`: DATETIME DEFAULT CURRENT_TIMESTAMP

---

## 4. 4-Day Execution Roadmap

### Day 1: Backend & Database
- Initialize `backend/` with `npm init -y` and install `express`, `cors`, `sqlite3` (or `better-sqlite3`), and `dotenv`.
- Set up the SQLite database and auto-create the `notes` table on startup.
- Implement all CRUD endpoints with basic validation (e.g., reject empty titles/content) and proper HTTP status codes.
- Test every endpoint using Postman, Thunder Client, or `curl`.
- Commit and push to GitHub.

### Day 2: Frontend Core CRUD (Vue.js)
- Initialize `frontend/` using `npm create vue@latest .` (choose JavaScript, no TypeScript needed).
- Install Tailwind CSS (optional, for fast styling).
- Build `src/services/api.js` using ES6+ `async/await` and `fetch` (or `axios`) pointing to an environment variable (`VITE_API_URL`).
- Build the core features:
  1. Display list/grid of notes.
  2. Create a new note form.
  3. Edit an existing note.
  4. Delete a note **with a confirmation prompt/modal**.
- Commit and push to GitHub.

### Day 3: UI Polish, Testing & Optional Bonus
- **UI Polish:** Add loading states, empty states ("No notes yet"), error handling, responsive design for mobile/desktop, and smooth hover/transition animations.
- **Thorough Testing:** Test edge cases (very long titles, empty inputs, rapid clicks, page refresh persistence).
- **Optional Bonus:** Add `Dockerfile`s and a `docker-compose.yml` to run both frontend and backend with one command.
- Commit and push to GitHub.

### Day 4: Deployment, Documentation & Submission
- Deploy the backend (e.g., Railway or Render) and note the live API URL.
- Deploy the frontend (e.g., Vercel or Netlify) with `VITE_API_URL` set to your live backend URL.
- Test the live deployed app end-to-end (Create, Read, Update, Delete).
- Complete `README.md` with:
  - Live Demo URL
  - Local setup instructions
  - **Development Process** section with **2–3 detailed AI usage examples** (Prompt, AI Output, Modifications/Verification, and Why).
- Submit via the assessment link (`https://hr.sudu.ai/pretask-submission`).

---

## 5. Final Submission Checklist
- [ ] Vue.js (JavaScript) frontend is responsive and uses ES6+ (`async/await`).
- [ ] RESTful API handles all CRUD operations cleanly.
- [ ] Database persists notes properly.
- [ ] Delete action includes a confirmation prompt.
- [ ] App is deployed and the live URL works without CORS errors.
- [ ] GitHub repository is **Public** and has clean commit history.
- [ ] `README.md` includes the **Development Process** section with 2–3 AI examples.