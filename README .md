# TIVITI — Where Creativity Meets Opportunity

A digital creative talent marketplace & agency connecting voice-over artists,
models and other creative professionals with paid opportunities, built on a
10% success-based commission model.

This is a full-stack MVP: React (Vite + Tailwind) frontend, Node/Express
backend, MongoDB database. It follows the same stack pattern as Stavera
(React Vite on Vercel, Node/Express on Render, MongoDB Atlas), so you can
reuse the same deployment muscle memory.

---

## 1. What's included

**Backend** (`/backend`)
- JWT auth (register/login) for three roles: `creative`, `client`, `admin`
- Creative profiles: category, skills, languages, portfolio (images, videos,
  voice samples via URL), verification level, wallet
- Client profiles
- Opportunity Board: post, browse, filter, apply
- Applications: Pending → Shortlisted → Hired → Completed, with the 10%
  commission auto-calculated on hire and the creative's wallet updated on
  completion
- Two-way reviews (client ↔ creative)
- Admin: platform stats, creative verification, user suspension

**Frontend** (`/frontend`)
- Landing page, register/login (role toggle)
- Opportunity Board + detail + apply flow
- Talent Board + Creative Card profile page
- Creative Dashboard: edit profile, add portfolio items, track applications, wallet
- Client Dashboard: post jobs, review applicants, shortlist → hire → mark complete
- Admin Dashboard: stats, verification management
- Design system: ink-navy/gold/coral palette, Anton + Inter + IBM Plex Mono
  type, a stamped "Creative Card" and waveform motif as the visual signature

**Not yet built** (intentionally deferred past MVP, per the original concept doc):
escrow/secure payments, AI-powered matching, audition/submission system,
contracts & usage-rights management, TIVITI Academy, mentorship, community feed.
Build these once the core loop (post → apply → hire → pay → review) is proven.

---

## 2. Run it locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI (a free MongoDB Atlas cluster works) and JWT_SECRET
npm run dev
```
API runs on `http://localhost:5000`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`. It talks to the API at
`http://localhost:5000/api` by default — override with a `VITE_API_URL` env
var if needed.

### First admin account
There's no public admin signup (by design — clients shouldn't be able to
self-promote to admin). Register a normal account, then in MongoDB set that
user's `role` field to `"admin"` directly, e.g. via MongoDB Atlas's
Data Explorer or `mongosh`:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

---

## 3. Deploy (same pattern as Stavera)

1. **Database** — create a free MongoDB Atlas cluster, copy the connection
   string into `MONGO_URI`.
2. **Backend** — push `/backend` to its own GitHub repo, deploy on Render as
   a Web Service (`npm install` build command, `npm start` start command),
   set the environment variables from `.env.example`.
3. **Frontend** — push `/frontend` to its own GitHub repo, deploy on Vercel
   (framework preset: Vite), set `VITE_API_URL` to your Render backend URL
   plus `/api`.
4. Update the backend's `CLIENT_URL` env var to your live Vercel URL so CORS
   allows it.

---

## 4. Notes on file uploads

Portfolio items (images, video, voice samples) currently take a **URL**, not
a file upload — the creative pastes a link to a hosted file. This keeps the
MVP simple and free. When ready to add direct upload, Cloudinary's free tier
is already stubbed in `backend/.env.example`; wire it into
`creativeRoutes.js`'s portfolio endpoint with `multer` + the `cloudinary` SDK
(both already in `package.json`).

---

## 5. The business model, encoded

- `Application.commission` = 10% of `agreedAmount`, calculated automatically
  when a client marks an applicant "Hired"
- `Application.payout` = the remaining 90%, credited to the creative's
  `wallet.totalEarned` when the client marks the job "Completed"
- No listing fees, no subscriptions — commission is the only revenue path
  in this MVP, matching the concept doc's "No Job = No Commission" principle
