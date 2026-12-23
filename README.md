# GATEPrep — GATE CSE Preparation & Examination Platform

A full-stack MERN learning, practice, and CBT examination platform built for **GATE Computer Science & Engineering (CSE)** aspirants, faculty mentors, and administrators.

## Features

### Student Portal
- **All 12 GATE CSE Subjects**: Complete syllabus topics, structured Markdown concept notes, formula sheets, and downloadable study notes for:
  1. Engineering Mathematics
  2. Discrete Mathematics
  3. Programming & Data Structures
  4. Algorithms
  5. Computer Organization
  6. Operating Systems
  7. Database Management Systems (DBMS)
  8. Computer Networks
  9. Theory of Computation
  10. Compiler Design
  11. Digital Logic
  12. General Aptitude
- **Topic-wise Practice**: Filter questions by subject, topic, and difficulty (`MCQ`, `MSQ`, `NAT`) with instant answer checking, explanations, and XP rewards.
- **CBT Mock Tests & Custom Test Builder**: Subject tests, full-length mock exams, GATE simulation mode, and a custom question-count generator with timer, question palette, auto-save, and negative marking.
- **Analytics & Smart Study Plan**: Score progression charts, strong/weak topic breakdown, personalized week-by-week study schedule, leaderboard, badges, and notifications.
- **GATEPrep AI Study Assistant**: Built-in GATE CSE concept tutor with optional Gemini API integration (`AI_PROVIDER=gemini`).

### Faculty Portal
- **Study Material CMS**: Upload PDF/Word handouts or Markdown concept notes and formula sheets per subject/topic, with automatic student notifications.
- **Question Bank & Test Manager**: Create/edit `MCQ`, `MSQ`, and `NAT` questions (including bulk question parsing) and publish timed tests.
- **Student Activity Tracker**: Monitor topic completion and test scores per subject.

### Admin Portal
- Manage users, roles (`student`, `faculty`, `admin`), subject curriculum, and platform-wide analytics.

---

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router v7, Recharts, Lucide React, Axios
- **Backend**: Node.js, Express, MongoDB + Mongoose, JWT Authentication, bcryptjs, express-rate-limit, express-validator

---

## Project Structure
```text
Gate/
├── backend/
│   ├── seeds/
│   │   ├── data/
│   │   │   ├── topicsData.js      # Topics for all 12 GATE CSE subjects
│   │   │   ├── materialsData.js   # Study notes & formula sheets for every topic
│   │   │   └── questionsData.js   # MCQ, MSQ & NAT practice/exam questions
│   │   └── seed.js                # Database seed script
│   └── src/
│       ├── config/                # DB & environment config
│       ├── controllers/           # Auth controller
│       ├── middleware/            # JWT auth, RBAC, rate limiter, validation, error handler
│       ├── models/                # Mongoose schemas
│       └── routes/                # REST API endpoints
├── frontend/
│   └── src/
│       ├── components/            # Navbar, Sidebar, MobileNav
│       ├── context/               # Auth, Theme, Notification contexts
│       ├── layouts/               # Main, Auth, Exam, Faculty, Admin layouts
│       ├── pages/                 # Student, Faculty, Admin, Auth & Public pages
│       └── services/              # Axios API client & service modules
└── package.json                   # Workspace convenience scripts
```

---

## Setup & Installation

### 1. Prerequisites
- Node.js >= 18
- MongoDB (local instance or MongoDB Atlas)

### 2. Install Dependencies
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 3. Configure Environment Variables
Copy the example env files and fill in your values:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

`backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/gate?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
AI_API_KEY=your_ai_api_key_here
AI_PROVIDER=mock
NODE_ENV=development
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=GATEPrep
```

### 4. Seed the Database
Populates all 12 GATE CSE subjects, topics, study materials, questions, tests, badges, and demo accounts:
```bash
npm run seed
```

### 5. Run Development Servers
In two terminals:
```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run server

# Terminal 2 — Frontend App (http://localhost:5173)
npm run client
```

To build the frontend for production:
```bash
npm run build
```

---

## Demo Accounts (after running `npm run seed`)
| Role | Email | Password |
|---|---|---|
| Student | `student@gateprep.com` | `student123` |
| Faculty | `faculty@gateprep.com` | `faculty123` |
| Admin | `admin@gateprep.com` | `admin123` |
