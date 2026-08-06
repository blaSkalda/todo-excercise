# TODO App — Technical Exercise

## Task

Build a TODO application that consumes a REST API. Requirements:

- View all TODOs
- Add a new TODO
- Mark a TODO as completed
- Filter TODOs by All / Active / Completed

**Backend:** Express, REST API, in-memory storage (no database).
**Frontend:** React (functional components + hooks), Redux, Tailwind CSS.

Note: storage is in-memory only — data does not need to survive a server restart.

## What's already set up for you

This repo is pre-wired so you can focus on the actual logic rather than tooling:

- `server/` — Express app with CORS + JSON middleware already configured,
  mounted at `/api/todos`. The route handlers and store are stubbed with
  `// TODO` comments for you to implement.
- `client/` — Vite + React + Redux Toolkit + Tailwind CSS, already configured
  and building. `src/api/todosApi.js` has working `fetch` helpers for the API
  — call these from your Redux thunks rather than writing your own fetch
  calls. The slice, components, and `App.jsx` are stubbed with `// TODO`
  comments.

You're free to restructure any of this if you'd prefer a different approach —
nothing here is required to stay as-is.

## Getting started

```bash
# terminal 1 — API
cd server
npm install
npm run dev      # http://localhost:4000

# terminal 2 — frontend
cd client
npm install
npm run dev       # http://localhost:5173
```

The client reads the API base URL from `client/.env` (`VITE_API_URL`,
defaults to `http://localhost:4000/api`).

## API contract

| Method | Path              | Body                        | Description             |
|--------|-------------------|------------------------------|--------------------------|
| GET    | `/api/todos`       | —                            | List all todos          |
| POST   | `/api/todos`       | `{ "text": string }`         | Create a todo           |
| PATCH  | `/api/todos/:id`   | `{ "completed": boolean }`   | Update completed status |

A todo looks like: `{ "id": string, "text": string, "completed": boolean }`.

## Submitting

Feel free to use AI tools as part of your workflow. When you're done, share
your repo (or a zip) along with a couple of sentences on any tradeoffs you
made given the time limit.
