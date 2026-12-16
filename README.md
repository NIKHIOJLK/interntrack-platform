# InternTrack

A portfolio tracker for students: log the internships and hackathons you have done,
with certificate links, and see them in one dashboard.

**Stack:** Node.js + Express · MongoDB (Mongoose) · JWT auth · bcrypt · HTML, CSS and
vanilla JavaScript frontend

## Features

- Register and log in. Passwords are hashed with bcrypt, and logins return a JWT that
  expires after a day.
- Add **internship records**: company, role, duration, skills learned, certificate link.
- Add **hackathon records**: name, organizer, position, certificate link.
- **My Records** and a dashboard show only the logged-in student's own records.
- The API never returns password hashes. Visitors can sign up only as `student` or
  `company`; `admin` can't be self-assigned.

## Project structure

```text
backend/
  server.js                   Express app
  config/db.js                MongoDB connection
  middleware/auth.js          verifies the JWT
  middleware/roleAuth.js      role check: roleAuth("admin") etc.
  models/                     User, InternshipRecord, HackathonRecord
  routes/                     auth, internship-records, hackathons
frontend/                     static pages (login, register, dashboard, add forms, records, profile)
```

## Run locally

You need Node.js 20+ and MongoDB, either local or a free Atlas cluster.

```bash
cd backend
cp .env.example .env        # set MONGO_URI and JWT_SECRET
npm install
npm run dev                 # API on http://localhost:5000
```

Then open `frontend/index.html` with a static server, for example the VS Code
"Live Server" extension. The frontend calls `http://localhost:5000/api` (set in
`frontend/script.js`).

## API

| Method | Path | Auth |
|---|---|---|
| POST | `/api/auth/register` | none |
| POST | `/api/auth/login` | none |
| POST | `/api/internship-records/add` | JWT |
| GET | `/api/internship-records/my` | JWT |
| POST | `/api/hackathons/add` | JWT |
| GET | `/api/hackathons/my` | JWT |

Send the token in the `Authorization` header, either as `Bearer <token>` or on its own.
