# Deployment Guide

This walks through getting the project on GitHub, setting up a free MongoDB database, and deploying the backend and frontend so you can submit a public URL.

## Step 1 — Push the code to GitHub

1. Create a new repository on GitHub (e.g. `task-tracker`). Leave it empty — no README, no .gitignore (we already have ours).
2. From the `task-tracker` folder on your machine, run:

```bash
git init
git add .
git commit -m "Initial commit: task tracker MERN app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-tracker.git
git push -u origin main
```

That single repo holds both `backend/` and `frontend/` — Render and Vercel can each be pointed at the right subfolder.

## Step 2 — Create a free MongoDB Atlas database

1. Go to mongodb.com/cloud/atlas and sign up (free tier, M0 cluster).
2. Create a cluster (any region close to you is fine).
3. Under **Database Access**, create a user with a username and password.
4. Under **Network Access**, add `0.0.0.0/0` so Render can reach it.
5. Click **Connect** → **Drivers** → copy the connection string. It looks like:

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskTracker?retryWrites=true&w=majority
```

Replace `<username>` and `<password>` with the credentials you created, and keep `taskTracker` as the database name (or change it to anything you like).

## Step 3 — Deploy the backend on Render

1. Go to render.com and sign in with GitHub.
2. Click **New** → **Web Service** → pick your `task-tracker` repo.
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Under **Environment Variables**, add:
   - `MONGO_URI` → the Atlas connection string from Step 2
   - `PORT` → `5000`
5. Click **Create Web Service**. Once deployed, Render gives you a URL like:

```
https://task-tracker-api.onrender.com
```

Test it by visiting that URL — you should see "Task Tracker API is running." Then check `https://task-tracker-api.onrender.com/api/tasks` returns `{"success":true,"count":0,"data":[]}`.

Note: Render's free tier spins down after inactivity, so the first request after idle time can take 20–30 seconds to respond. That's expected.

## Step 4 — Deploy the frontend on Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click **Add New** → **Project** → pick the same `task-tracker` repo.
3. Set:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite (Vercel should detect this automatically)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `VITE_API_URL` → `https://task-tracker-api.onrender.com/api/tasks` (your Render URL from Step 3, with `/api/tasks` appended)
5. Click **Deploy**. Vercel gives you a URL like:

```
https://task-tracker-yourname.vercel.app
```

## Step 5 — Final check

Open the Vercel URL, create a task, refresh the page, and confirm it's still there — that confirms the frontend, backend, and database are all wired up correctly.

Update the **Live Demo** links at the top of `README.md` with your actual URLs before submitting.

## Submission checklist

- [ ] GitHub repository link (public)
- [ ] Deployed frontend URL (Vercel)
- [ ] Deployed backend URL (Render)
- [ ] README updated with both live links
- [ ] Tested CRUD operations on the live site, not just locally
