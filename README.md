Nasa Hair Clips - Objects from NASA

The NASA Space Data Explorer brings together APOD imagery, DONKI space weather events, and an interactive CME tracking globe.

## Features

- Astronomy Picture of the Day gallery with image, video, and unknown-media handling.
- Space Weather Dashboard for CME, FLR, GST, SEP, and IPS events.
- Backend-proxied NASA API access so API keys are never exposed in the frontend.
- Cached DONKI requests to reduce NASA rate-limit pressure.

## Tech Stack

- Frontend: React, Vite, Context API, Axios
- Backend: Node.js, Express, Axios
- Data source: NASA Open APIs

## Local Setup

1. Install dependencies:

```bash
cd frontend
npm install

cd ../backend
npm install
```

2. Create backend environment file:

```bash
cd backend
cp .env.example .env
```

Required backend env:

```bash
NODE_ENV=development
PORT=8000
NASA_API_KEY=your_key
CORS_ORIGIN=http://localhost:5173
```

3. Optional frontend env:

```bash
cd frontend
cp .env.example .env
```

4. Run locally:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

## Production

Frontend:

```bash
cd frontend
npm ci
npm run build
```

Backend:

```bash
cd backend
npm ci --omit=dev
npm start
```

Set production env values on the host:

```bash
NODE_ENV=production
PORT=8000
NASA_API_KEY=your_real_nasa_key
CORS_ORIGIN=https://your-frontend-domain.com
```

Health check:

```bash
GET /api/health
```

## Docker

Create `backend/.env` first:

```bash
cp backend/.env.example backend/.env
```

For local Docker Compose, keep:

```bash
NASA_API_KEY=your_real_nasa_key
```

Then run:

```bash
docker compose up --build
```

Open:

```bash
http://localhost:8080
```

The frontend container serves the Vite build with Nginx and proxies `/api` to the backend container. The backend is also exposed on:

```bash
http://localhost:8000/api/health
```

For deployed Docker environments, change `CORS_ORIGIN` in `compose.yaml` or override it with your real frontend origin.
