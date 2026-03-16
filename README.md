Step 1 — Go to your repo:
https://github.com/Dibyajyoti882/placehub
Step 2 — Click "Add a README" or create new file called README.md
Step 3 — Paste this:
markdown# 🎓 PlaceHub — Student Placement Portal

A full-stack student placement portal connecting students with recruiters through an admin-controlled platform.

![Tech Stack](https://img.shields.io/badge/Node.js-Express-green)
![Database](https://img.shields.io/badge/Database-SQLite-blue)
![Frontend](https://img.shields.io/badge/Frontend-React+Vite-cyan)

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite + React Router v6 |
| Backend | Node.js + Express.js |
| Database | SQLite (Sequelize ORM) |
| Auth | JWT + Cookie-based |
| Styling | Inline CSS + Custom Animations |

---

## 👥 User Roles

| Role | Access |
|------|--------|
| 🎓 Student | Browse jobs, apply, track applications |
| 🏢 Recruiter | Post jobs, view & manage applicants |
| 🛡 Admin | Approve recruiters, approve jobs, manage users |

---

## ⚙️ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/Dibyajyoti882/placehub.git
cd placehub
```

### 2. Setup Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

### 4. Create Admin Account
Open browser console (F12) and paste:
```js
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Admin",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin",
    branch: "", cgpa: 0, phone: "",
    companyName: "", location: ""
  })
}).then(r => r.json()).then(console.log)
```

---

## 🔌 API Endpoints

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Admin
```
GET    /api/admin/stats
GET    /api/admin/pending-recruiters
PATCH  /api/admin/recruiters/:id/approve
PATCH  /api/admin/recruiters/:id/reject
GET    /api/admin/students
GET    /api/admin/jobs
PATCH  /api/admin/jobs/:id/approve
PATCH  /api/admin/jobs/:id/reject
```

### Jobs
```
GET    /api/jobs
POST   /api/jobs
GET    /api/jobs/my-jobs
GET    /api/jobs/my-applications
POST   /api/jobs/:id/apply
GET    /api/jobs/:id/applicants
PATCH  /api/jobs/applications/:id
```

### Recruiter
```
GET    /api/recruiter/stats
GET    /api/recruiter/jobs
GET    /api/recruiter/jobs/:id/applicants
PATCH  /api/recruiter/applications/:id
```

---

## 📁 Project Structure
```
placehub/
├── backend/
│   ├── server.js
│   ├── .env
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── hooks/
        ├── pages/
        └── utils/
```

---

## 🔑 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gmail.com | admin123 |
| Student | register on /register | min 6 chars |
| Recruiter | register on /register | needs admin approval |

---

## 📦 Environment Variables
```env
PORT=5000
JWT_SECRET=mysupersecretkey123
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

---

## 🔄 Workflow

**Recruiter:** Register → Admin approves → Post job → Admin approves job → Students apply → Recruiter accepts/rejects

**Student:** Register → Browse approved jobs → Apply → Track status

---

Built with ✦ by Dibyajyoti
