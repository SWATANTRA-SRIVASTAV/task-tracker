# Task Tracker

A full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js). Users can create, view, update, and delete tasks, track their status and priority, and filter or sort the task list — all without a page reload.

## Live Demo

- Frontend: [task-tracker-vert-six.vercel.app](https://task-tracker-vert-six.vercel.app)
- Backend API: [task-tracker-86uw.onrender.com](https://task-tracker-86uw.onrender.com)

> Note: the backend runs on Render's free tier, which spins down after periods of inactivity. The first request after some idle time can take 30–50 seconds to respond while the server wakes up — this is expected, not a bug.

## Features

- Full CRUD on tasks (create, read, update, delete)
- Form validation on both client and server
- Status workflow: pending → in-progress → completed
- Priority levels (low, medium, high) with color-coded cards
- Search by title, filter by status/priority, and sort by date or priority
- Toast notifications for success and error states
- Fully responsive layout, down to mobile width
- Clean separation between backend (REST API) and frontend (React SPA)

## Tech Stack

| Layer    | Technology              |
|----------|--------------------------|
| Frontend | React (Vite), Axios      |
| Backend  | Node.js, Express         |
| Database | MongoDB (Mongoose ODM)   |
| Hosting  | Render (API) + Vercel (client) |

## Project Structure

```
task-tracker/
├── backend/
│   ├── config/db.js              MongoDB connection
│   ├── controllers/taskController.js   CRUD logic
│   ├── middleware/errorHandler.js
│   ├── models/Task.js            Mongoose schema
│   ├── routes/taskRoutes.js
│   ├── server.js                 App entry point
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/taskApi.js         Axios calls to the backend
    │   ├── components/            TaskForm, TaskItem, TaskList, FilterBar, Toast
    │   ├── styles/index.css
    │   └── App.jsx
    └── .env.example
```

## API Reference

Base URL: `/api/tasks`

| Method | Endpoint          | Description              |
|--------|-------------------|---------------------------|
| GET    | `/api/tasks`      | List tasks (supports `status`, `priority`, `search`, `sortBy` query params) |
| GET    | `/api/tasks/:id`  | Get a single task         |
| POST   | `/api/tasks`      | Create a task              |
| PUT    | `/api/tasks/:id`  | Update a task              |
| DELETE | `/api/tasks/:id`  | Delete a task              |

Task object shape:

```json
{
  "title": "Write project proposal",
  "description": "Draft the scope and timeline",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-07-05"
}
```

## Running Locally

### 1. Database

Create a free MongoDB Atlas cluster (or run MongoDB locally) and grab the connection string.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env and paste your MONGO_URI
npm run dev
```

The API will run on `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_URL should point to your backend, e.g. http://localhost:5000/api/tasks
npm run dev
```

The app will run on `http://localhost:5173`.

## Deployment

See `DEPLOYMENT.md` for the full step-by-step guide to deploying the backend on Render and the frontend on Vercel, and connecting them to a MongoDB Atlas database.

## License

This project was built as a technical assignment and is free to use for learning purposes.
