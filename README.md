# Nasa Hair Clips

Objects from NASA, collected in one clean space.

This app shows NASA APOD media, recent space-weather events, CME data, linked/independent DONKI events, and an interactive globe view. The frontend never calls NASA directly. All NASA data goes through the backend, so the API key stays private.

## What It Does

- APOD gallery with images, videos, unknown media states, recent viewed posts, and downloads.
- NASA hairclips/gallery pages using public assets from the Vite `public` folder.
- Space weather dashboard for CME, FLR, GST, SEP, and IPS events.
- CME date-range fetching in small day chunks.
- Linked events, independent events, and separated event cards.
- Backend cache/retry handling for slower NASA DONKI requests.
- Manual GitHub Pages deploy, no GitHub Actions, no CI/CD.

## Stack

- Frontend: React, Vite, Axios, React Router, Lucide icons
- Backend: Node.js, Express, Axios
- Data: NASA Open APIs
- Deploy plan: GitHub Pages frontend + hosted backend, like Render

## Project Structure

```text
frontend/
  src/
  public/
  package.json

backend/
  controllers/
  routes/
  config/
  constants/
  utils/
  server.js

render.yaml
compose.yaml
```

## Important Rule

The frontend should not directly hit NASA APIs.

Frontend calls:

```text
your-backend-url/api/...
```

Backend calls:

```text
api.nasa.gov/...
```

That keeps `NASA_API_KEY` safe.

## Local Setup

Install frontend:

```bash
cd frontend
npm install
```

Install backend:

```bash
cd backend
npm install
```

Create backend env:

```bash
cd backend
cp .env.example .env
```

Backend `.env`:

```bash
NODE_ENV=development
PORT=8000
NASA_API_KEY=your_nasa_api_key
CORS_ORIGIN=http://localhost:5173
```

Optional frontend `.env` for local dev:

```bash
VITE_API_PROXY_TARGET=http://localhost:8000
VITE_DEV_PORT=5173
VITE_API_BASE_URL=
VITE_APP_BASE=/
```

Run backend:

```bash
cd backend
npm run dev
```

Run frontend:

```bash
cd frontend
npm run dev
```

Open:

```text
http://localhost:5173
```

## Backend Health Check

After starting the backend:

```text
http://localhost:8000/api/health
```

Expected:

```json
{"status":"ok"}
```

## Frontend Build

Normal production build:

```bash
cd frontend
npm run build
```

GitHub Pages build for this repo:

```bash
cd frontend
npm run build:pages
```

Current Pages base:

```text
/nasahairclips/
```

Current homepage shape:

```text
https://your-github-username.github.io/nasahairclips
```

## Manual GitHub Pages Deploy

This project is set up without GitHub Actions.

Manual deploy command:

```bash
cd frontend
npm run deploy
```

That command:

1. Builds the frontend with base `/nasahairclips/`.
2. Creates/updates the `gh-pages` branch.
3. Pushes only the built `dist` files to GitHub Pages.

In GitHub repo settings:

```text
Settings -> Pages
Source: Deploy from a branch
Branch: gh-pages
Folder: / root
```

Your app routes will look like:

```text
https://your-github-username.github.io/nasahairclips/#/
https://your-github-username.github.io/nasahairclips/#/apod
https://your-github-username.github.io/nasahairclips/#/events
```

## Frontend Production Env

Before manual deploy, create:

```text
frontend/.env.production
```

Put your hosted backend URL there:

```bash
VITE_API_BASE_URL=https://your-backend-url
```

Example:

```bash
VITE_API_BASE_URL=https://nasa-hairclips-api.onrender.com
```

Do not put NASA API keys in frontend env files.

## Backend Deploy

Recommended simple setup:

```text
Frontend: GitHub Pages
Backend: Render
```

On Render:

```text
Root Directory: backend
Build Command: npm install
Start Command: npm start
```

Backend production env:

```bash
NODE_ENV=production
NASA_API_KEY=your_real_nasa_api_key
CORS_ORIGIN=https://your-github-username.github.io
```

Important: `CORS_ORIGIN` should be only the origin.

Use this:

```text
https://your-github-username.github.io
```

Not this:

```text
https://your-github-username.github.io/nasahairclips
```

## Docker

Create backend env first:

```bash
cp backend/.env.example backend/.env
```

Run:

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

Backend health:

```text
http://localhost:8000/api/health
```

## Useful Scripts

Frontend:

```bash
npm run dev
npm run build
npm run build:pages
npm run deploy
npm run lint
```

Backend:

```bash
npm run dev
npm start
```

## Notes

- Keep `frontend/public` committed because the app uses those SVG/media assets after deployment.
- Keep `.env` files out of git.
- `frontend/dist` is generated output and should stay out of git.
- If the GitHub repo name changes, update both `homepage` and `build:pages` in `frontend/package.json`.
- NASA DONKI can be slow sometimes, so the backend uses caching/retry handling instead of making the frontend fight NASA directly.
