# GiftWatch

GiftWatch is a MERN gift-card and voucher expiry tracker.

## Structure

```text
GiftWatch/
├── frontend/   React, Vite, Tailwind
├── backend/    Express, Mongoose
├── docs/
└── screenshots/
```

## Setup

### 1. MongoDB Atlas

1. Create an Atlas project and database cluster.
2. Create a database user and allow your IP address in Network Access.
3. Copy the connection string.
4. Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

No database credentials are included in this repository. MongoDB connection is blocked until `MONGODB_URI` is configured.

### 2. Run

```bash
cd backend
npm install
npm run dev
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Commands

- Frontend build: `npm run build`
- Frontend dev server: `npm run dev`
- Backend dev server: `npm run dev`
- Backend tests: `npm test`

## Known limitation

MongoDB Atlas credentials were not available in the workspace, so the application code and environment templates are complete but a live database connection could not be verified.

## Code0

This workspace implementation was developed through the VS Code/Copilot SDK Code0 workflow, including Mongoose model/CRUD implementation, React UI/API integration, backend tests, debugging, and build verification.
