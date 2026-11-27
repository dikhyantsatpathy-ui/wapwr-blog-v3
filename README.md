# Deploy Index

A small MERN blog built for **CSE 3395, Assignment 4** (Containerization, Cloud Deployment and
CI/CD Automation of a MERN Stack Blog Application), B.Tech CSIT, 5th semester, ITER (SOA).

You can read the latest posts, open a single post and publish a new one. The API validates every
field on the server, and the React form validates the same rules before it sends anything.

## Stack

| Layer | Choice |
|---|---|
| Frontend | React 19, Vite 6, React Router 7, TanStack Query 5, hand-written CSS |
| Backend | Node 22, Express 5, Mongoose 8, Vitest + Supertest |
| Database | MongoDB 7 (Docker locally, MongoDB Atlas in the cloud) |
| Packaging | Docker, Docker Compose |
| CI/CD | GitHub Actions, Docker Hub, Render |

## Run it locally

```bash
# 1. database
docker run -d --name wapwr-mongo -p 27017:27017 mongo:7

# 2. backend
cd backend
cp .env.example .env
npm install
npm run dev          # http://localhost:5000

# 3. frontend
cd ../frontend
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```

Optional: `node scripts/seed.js` fills the database with five sample posts.

## Scripts

| Where | Command | What it does |
|---|---|---|
| backend | `npm run dev` | start with `node --watch` |
| backend | `npm test` | Vitest suite, needs MongoDB on `MONGODB_URI_TEST` |
| backend | `npm run lint` | ESLint 9 flat config |
| frontend | `npm run dev` | Vite dev server |
| frontend | `npm run build` | production build into `dist/` |
| frontend | `npm run lint` | ESLint with the React plugins |

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | status, uptime, database state |
| GET | `/api/blogs?limit=10&skip=0` | newest first, with `meta.total` |
| GET | `/api/blogs/:id` | one post, 400 for a bad id, 404 if missing |
| POST | `/api/blogs` | create a post, 400 with per-field errors |

Responses always look like `{ success, data }` or `{ success: false, message, errors }`.

## Environment variables

Backend: `PORT`, `MONGODB_URI`, `CORS_ORIGIN`, `NODE_ENV`.
Frontend: `VITE_API_URL` (baked in at build time by Vite).

Real values never go into git. Use `.env.example` as the template, GitHub secrets in CI, and
Render environment variables in the cloud.

## Layout

```
backend/    Express API, Mongoose model, validation, tests
frontend/   React app, API client, TanStack Query hooks, CSS
scripts/    seed script
.github/    CI and CD workflows
```
