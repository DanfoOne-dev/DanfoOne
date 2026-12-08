# DanfoOne — Official Website

DanfoOne is a Nigerian transportation technology company. Its mobile app is the
transportation product; this website is the company's public presence — brand and
trust platform, driver/fleet recruitment, bus rental enquiries and partnerships.

## Stack

**Frontend:** React · TypeScript · Vite · Tailwind CSS · React Router · Lucide React
(dark/light theme, persisted in `localStorage`)

**Backend:** Node.js · Express · Mongoose (MongoDB Atlas) · dotenv · CORS

```text
├── src/            → React frontend (Vite)
├── server/src/     → Express API (TypeScript)
│   ├── models/     → Mongoose models (Contact, Driver, Rental, Partnership)
│   ├── routes/     → API routes
│   ├── middleware/ → Validation helpers
│   └── server.ts   → API entry point
├── .env.example    → Environment variable template
└── README.md
```

## Requirements

- Node.js 18+
- A MongoDB Atlas account (free M0 cluster is enough)

## 1. Local setup

```bash
# 1. Clone or download the project
# 2. Install dependencies (frontend + backend share one package.json)
npm install

# 3. Create your local env file
cp .env.example .env
```

## 2. MongoDB Atlas setup

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com) and create a free cluster.
2. In **Database Access**, create a database user (username + password).
3. In **Network Access**, allow your current IP (or `0.0.0.0/0` while testing).
4. Click **Connect → Drivers → Node.js** and copy the connection string. It looks like:

```text
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
```

5. Open `.env` and paste it into `MONGODB_URI`, replacing `<password>` with your real
   database user password. You can also add a database name, e.g.
   `...mongodb.net/danfoone?retryWrites=...`

Never commit `.env` or share your connection string. Collections are created
automatically on first successful form submission.

## 3. Environment variables

`.env` (local) — the backend values are read by the Express server, the `VITE_API_URL`
value is read by the frontend:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/danfoone
PORT=5000
CLIENT_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000
```

- `MONGODB_URI` — Atlas connection string (backend only, never exposed to the browser).
- `PORT` — port the API listens on.
- `CLIENT_URL` — frontend origin(s) allowed by CORS; comma-separate for several.
- `VITE_API_URL` — base URL of the API used by the frontend forms. In production,
  set this to your deployed API URL before building.

## 4. Run locally

```bash
# Terminal 1 — backend (http://localhost:5000)
npm run server:dev

# Terminal 2 — frontend (http://localhost:5173)
npm run dev
```

Open `http://localhost:5173`. Verify the API at `http://localhost:5000/api/health`:

```json
{ "status": "ok", "db": "connected" }
```

If it reports `"db": "disconnected"`, re-check `MONGODB_URI`.

## 5. Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite frontend dev server |
| `npm run build` | Production frontend build into `dist/` |
| `npm run typecheck` | Typecheck the frontend |
| `npm run typecheck:server` | Typecheck the backend |
| `npm run server:dev` | Run the Express API with watch/reload |
| `npm run server:start` | Run the Express API (production-style) |

## 6. API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check; reports DB connection state |
| POST | `/api/contact` | Contact form submissions |
| POST | `/api/drivers/apply` | Driver applications |
| POST | `/api/rentals/request` | Bus rental requests |
| POST | `/api/partnerships/request` | Partnership proposals |

All POST endpoints validate input server-side (required fields, email format, string
lengths, numeric ranges, enum values, date validity) and return `400` on invalid data,
`500` on unexpected errors. Internal error details are never exposed to clients.

## 7. Production build & deployment

```bash
npm run build        # frontend → dist/
npm run typecheck    # optional sanity check
```

**Frontend:** deploy the `dist/` folder to any static host. Before building, set
`VITE_API_URL` in `.env` (or the host's environment settings) to your deployed API URL —
e.g. `VITE_API_URL=https://api.yourdomain.com`. Frontend and backend do not need to be
hosted on the same service.

**Backend:** deploy the `server/` folder (Node 18+) to any Node-compatible host
(Railway, Render, Fly.io, a VPS, etc.). Configure on the host:

```env
MONGODB_URI=<your Atlas connection string>
PORT=5000
CLIENT_URL=https://your-frontend-domain.com
```

The server listens on `process.env.PORT` and applies CORS to the origins in
`CLIENT_URL`. Run with `npm run server:start` (or your host's start command).

## 8. Replacing placeholder content

- **Contact details** — the site intentionally contains no invented phone numbers,
  emails or addresses. If you want direct contact details shown, add them in
  `src/pages/ContactPage.tsx` and `src/components/Footer.tsx`.
- **App store links** — the "Download the App" buttons are marked "Coming soon".
  Once the app is live, replace the placeholder badges in
  `src/components/AppStoreButtons.tsx` with real App Store / Google Play URLs.
- **Legal pages** — Privacy Policy and Terms of Service are placeholders in
  `src/components/Footer.tsx`.
- **Branding & copy** — colors live in `tailwind.config.js`; page copy lives in
  `src/pages/`. The logo is an inline SVG in `src/components/Logo.tsx`.

## Data & security notes

- The MongoDB connection string is used only inside the Express server. It is never
  bundled into frontend code.
- Only the fields users type into the forms are stored — no extra sensitive data.
- `.env` is git-ignored; `.env.example` is the committed template.
