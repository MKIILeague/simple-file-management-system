# Prompt 6 — Deployment checklist

For a **no-payment demo with the current code**, use **Railway Free for Express and SQLite** and **Vercel Hobby for Vue**. Follow the Railway column below and attach the volume before creating notes. Railway Free includes one 0.5 GB volume and $1 of monthly usage with no credit card. The API can sleep when idle and stops for the rest of the billing cycle if it uses the monthly allowance. Vercel Hobby is for personal, non-commercial projects. [Railway Free plan](https://docs.railway.com/pricing/free-plan) · [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)

**Vercel can host both Vue and Express with a hosted database.** Express runs as a Vercel Function, and its writable `/tmp` storage is temporary. To keep notes after a redeploy, adapt the backend to use a hosted database such as Turso's free plan. Keep the database credentials in backend environment variables. [Express on Vercel](https://vercel.com/docs/frameworks/backend/express) · [Vercel Functions filesystem](https://vercel.com/docs/functions/runtimes#file-system-support) · [Turso pricing](https://turso.tech/pricing)

Render Free can run the current backend for a disposable demo. Its local SQLite file can be lost when the service spins down, restarts, or redeploys. A persistent Render disk requires a paid service. [Render Free limits](https://render.com/docs/free)

## 1. Prepare the GitHub branch

- [ ] Commit and push the working backend and frontend, including both `package-lock.json` files. Include `backend/Dockerfile` if you choose Railway. The hosting services build from the Git branch you connect, so local fixes need to be pushed first.
- [ ] Keep local `.env` files and `notes.db` out of Git. The hosted app creates its own database on first start.

## 2. Deploy the Express API

| Setting | Render | Railway |
| --- | --- | --- |
| Service | New **Web Service**, Node runtime | Add a service from the GitHub repository |
| Root directory | `backend` | `/backend` |
| Build and start | Build with `npm ci`, start with `npm start` | Railway detects `backend/Dockerfile` and uses its build and start commands |
| Node version | Set `NODE_VERSION=22.23.5` to match the locally tested version. The backend requires Node `22.13.0` or newer. | The Dockerfile uses Node 22 |
| `PORT` | Use Render's supplied `PORT`, which defaults to `10000` | Set `PORT=3000` and use target port `3000` when generating the public domain |
| SQLite storage | Attach a persistent disk at `/var/data` and set `SQLITE_PATH=/var/data/notes.db` | Attach a volume at `/app/data` and set `SQLITE_PATH=/app/data/notes.db` |

[Render web services](https://render.com/docs/web-services) · [Render Node versions](https://render.com/docs/node-version) · [Railway monorepos](https://docs.railway.com/deployments/monorepo) · [Railway Dockerfiles](https://docs.railway.com/builds/dockerfiles) · [Railway volumes](https://docs.railway.com/volumes)

- [ ] Deploy the API. Copy its public HTTPS URL. On Railway, use **Settings → Networking → Public Networking → Generate Domain**. Open `<backend-url>/api/notes` and confirm it returns a JSON array. `[]` is expected for a fresh database. [Railway public networking](https://docs.railway.com/networking/public-networking)

## 3. Deploy the Vue frontend

- [ ] Import the same repository. On **Vercel**, select the Vite preset and set the **Root Directory** to `frontend`. On **Netlify**, set the **Base directory** to `frontend`. Use `npm run build` and `dist` as the output or publish directory. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) · [Netlify monorepo settings](https://docs.netlify.com/build/configure-builds/monorepos/) · [Vite on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)
- [ ] Add `VITE_API_URL` to the frontend host's production build environment. Set it to your backend's public HTTPS URL ending in `/api`, for example `https://your-notes-api.onrender.com/api`. The app appends `/notes`. Deploy and copy the frontend's public URL. Rebuild the frontend after changing `VITE_API_URL`. [Vite environment variables](https://vite.dev/guide/env-and-mode)

## 4. Configure CORS in Express

- [ ] In [`backend/server.js`](backend/server.js), replace the current `app.use(cors())` with the following. Keep this middleware before the notes routes. [Express CORS middleware](https://expressjs.com/en/resources/middleware/cors/)

  ```js
  const frontendOrigin = process.env.FRONTEND_ORIGIN;
  app.use(cors({
    origin: frontendOrigin || ['http://localhost:5173', 'http://localhost:8080'],
  }));
  ```

- [ ] On the backend host, set `FRONTEND_ORIGIN` to the frontend's exact origin, such as `https://your-notes.vercel.app`. Leave off the trailing slash and any path. Commit and push the code change, then confirm the backend redeploys with the new variable.

## 5. Verify and troubleshoot

- [ ] In the deployed frontend, create a test note and edit it. Reload the page, then redeploy the backend and check the note again. Delete the test note after the persistence check.
- **API reports 502 or fails to start.** Check the backend logs and confirm the root directory, Node version, and port. `backend/package.json` already defines `npm start` as `node server.js`. A missing-script error usually means the build is running from the wrong directory.
- **The app says it cannot reach the notes API.** Open `<backend-url>/api/notes` directly. If it returns JSON, open the browser's Network tab and check the request URL. A request to `localhost:3000` means the frontend build is missing `VITE_API_URL`. A CORS error calls for checking `FRONTEND_ORIGIN` against the URL in the browser.
- **Notes disappear after a restart or redeploy.** Check that the volume is attached and that `SQLITE_PATH` points inside it. Render's free web service has ephemeral storage. If Railway logs show a write-permission error with the current Dockerfile's `USER node`, see Railway's documented permissions setting for non-root images. [Render disk behavior](https://render.com/docs/disks) · [Railway volume permissions](https://docs.railway.com/volumes#permissions)
