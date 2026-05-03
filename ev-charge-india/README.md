# ⚡ EV Charge India - Full Stack Application

India's Smart EV Charging Station booking platform. Built with Node.js + Express backend and a vanilla JS frontend.

---

## 🗂️ Project Structure

```
ev-charge-india/
├── backend/
│   ├── server.js          # Express API server
│   ├── data/              # NeDB database files (auto-created)
│   └── package.json
├── frontend/
│   └── public/
│       └── index.html     # Full SPA frontend
├── .vscode/
│   ├── launch.json        # Debug config for VSCode
│   ├── settings.json
│   └── extensions.json
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- A modern browser (Chrome, Firefox, Edge)

### Step 1 — Install Dependencies

Open a terminal in the project root folder and run:

```bash
npm install
```

### Step 2 — Start the Server

```bash
npm start
```

You'll see:
```
✅ Stations seeded
✅ Demo user seeded
🚀 EV Charge India Server running at: http://localhost:3000
```

### Step 3 — Open in Browser

Go to: **http://localhost:3000**

---

## 🔑 Demo Login

| Field    | Value          |
|----------|----------------|
| Mobile   | `9876543210`   |
| Password | `password123`  |

---

## 🖥️ Run in VSCode

1. Open the `ev-charge-india` folder in VSCode:
   ```bash
   code .
   ```

2. Install recommended extensions when prompted.

3. Press **F5** (or go to Run → Start Debugging) to launch the server using the pre-configured debug profile.

4. The terminal will show the server URL. Open **http://localhost:3000** in your browser.

### Hot Reload (optional)
Install nodemon globally for automatic reload on file changes:
```bash
npm install -g nodemon
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint                   | Auth | Description              |
|--------|----------------------------|------|--------------------------|
| POST   | `/api/auth/login`          | ❌   | Login                    |
| POST   | `/api/auth/register`       | ❌   | Register new account     |
| GET    | `/api/stations`            | ❌   | Get all stations         |
| GET    | `/api/stations?city=Mumbai`| ❌   | Filter by city           |
| GET    | `/api/stations/:id`        | ❌   | Get single station       |
| GET    | `/api/bookings`            | ✅   | Get user's bookings      |
| POST   | `/api/bookings`            | ✅   | Create a booking         |
| PUT    | `/api/bookings/:id/cancel` | ✅   | Cancel a booking         |
| GET    | `/api/analytics`           | ✅   | Get user analytics       |

---

## 💾 Database

Uses **NeDB** — a lightweight, serverless, file-based database (no setup required!).

Database files are auto-created in `backend/data/`:
- `users.db` — user accounts
- `stations.db` — charging stations & slot status
- `bookings.db` — all bookings

---

## ✨ Features

- 🔐 **Auth** — JWT login / register with bcrypt password hashing
- 🗺️ **Stations** — Filter by city & charger type, sort by distance
- 📅 **Booking** — Book any available slot with real-time availability
- ❌ **Cancel** — Cancel upcoming bookings and auto-free the slot
- 📊 **Analytics** — Charts for weekly usage, popular times, CO₂ savings
- 📱 **Responsive** — Works on mobile, tablet, and desktop
- 🔄 **Auto-sim** — Occupied slots tick down every 60 seconds

---

## 🛠️ Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | HTML5, Tailwind CSS, Chart.js |
| Backend   | Node.js, Express.js           |
| Database  | NeDB (file-based, no setup)   |
| Auth      | JWT + bcryptjs                |
| Styling   | Tailwind CSS CDN + FontAwesome|

---

## 🧑‍💻 Troubleshooting

**Port already in use?**
```bash
# Change port in backend/server.js line: const PORT = 3000;
# Or kill the process using port 3000:
npx kill-port 3000
```

**Can't login?**
- Make sure the server is running (`npm start`)
- Use demo credentials: `9876543210` / `password123`
- The database auto-seeds on first run

**Blank page?**
- Open browser DevTools (F12) → Console for errors
- Make sure you're at `http://localhost:3000` (not `file://...`)
