# SkillSprint — Coding Interview & DSA Revision Tracker

SkillSprint is a full-stack coding interview and Data Structures & Algorithms (DSA) revision tracker. It helps developers log solved problems, store key algorithmic intuition and complexity notes, track difficulty breakdowns, and manage a spaced-repetition revision queue without requiring an external database.

## Live Deployments

- **Live Frontend (Vercel):** [https://skillsprint-drab.vercel.app](https://skillsprint-drab.vercel.app)
- **Live Backend (Render):** [https://skillsprint-fyv5.onrender.com](https://skillsprint-fyv5.onrender.com)

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, `lucide-react`
- **Backend:** Node.js, Express 4, `cors`
- **Persistence:** Local JSON file storage (`backend/data.json`) via Node's built-in `fs` module

## Folder Structure

```text
skillsprint/
├── .gitignore
├── README.md
├── backend/
│   ├── data.json          # Local persistent storage (pre-populated with 5 sample DSA problems)
│   ├── index.js           # Express API server & routes
│   └── package.json
└── frontend/
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── api.js
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        └── components/
            ├── AddProblemForm.jsx
            ├── ProblemCard.jsx
            └── StatsBar.jsx
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check (`{ status: "ok" }`) |
| `GET` | `/api/problems` | Fetch all tracked DSA problems |
| `POST` | `/api/problems` | Create a new problem (`title`, `topic`, `difficulty`, `notes`, `needsRevision`) |
| `PATCH` | `/api/problems/:id/revision` | Toggle `needsRevision` status for a problem |
| `DELETE` | `/api/problems/:id` | Delete a problem by ID |

## Local Setup

### 1. Start the Backend API

```bash
cd backend
npm install
npm start
```

The Express server runs on `http://localhost:5000` by default (configurable via the `PORT` environment variable).

### 2. Start the Frontend Dashboard

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite local URL (typically `http://localhost:5173`). By default, the frontend connects to `http://localhost:5000` unless `VITE_API_URL` is configured.

## Deployment

### Backend on Render

1. Create a new **Web Service** on Render connected to this repository.
2. Configure the service settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
3. Deploy and copy the generated Render service URL (e.g., `https://skillsprint-api.onrender.com`).

> **Note:** Since `backend/data.json` is stored on the local filesystem, attach a Render Persistent Disk if you require durable writes across container restarts/redeploys.

### Frontend on Vercel

1. Import this repository into Vercel.
2. Configure the project settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add the environment variable:
   - **`VITE_API_URL`:** Your deployed Render backend URL (e.g., `https://skillsprint-api.onrender.com`)
4. Deploy.
