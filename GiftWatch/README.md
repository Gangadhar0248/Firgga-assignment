# GiftWatch

GiftWatch is a full-stack MERN gift-card and voucher expiry tracker. It helps users record gift cards, organize them by category and status, update or delete records, mark cards as used, and review upcoming expirations and money at risk.

## Table of Contents

- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Setup and Installation](#setup-and-installation)
- [MongoDB and Environment Configuration](#mongodb-and-environment-configuration)
- [Running the Complete Application](#running-the-complete-application)
- [API Overview](#api-overview)
- [Gift Card Data Model](#gift-card-data-model)
- [Application Screenshots](#application-screenshots)
- [Testing and Debugging](#testing-and-debugging)
- [Independent Verification](#independent-verification)
- [AI Development Experience - Code0 VS Code Extension](#ai-development-experience--code0-vs-code-extension)
- [Known Limitations](#known-limitations)
- [Author](#author)

## Problem Statement

Gift cards are easy to lose track of, especially when several cards have different expiry dates, brands, categories, and balances. Manual tracking makes it difficult to identify cards that expire soon or to calculate the value that may become unusable.

## Solution

GiftWatch provides a central web application for managing gift cards and calculating their expiry status. The backend stores and validates card information, while the frontend provides dashboard summaries, searching, filtering, sorting, CRUD actions, and a used-card view.

## Features

- Dashboard with total cards, active cards, expiring-soon cards, urgent cards, cards expiring today, expired cards, and used cards.
- Total active gift-card value and money at risk for cards expiring within seven days.
- Recently added cards and upcoming expiration lists.
- Search by card name or brand.
- Filter by category and expiry status.
- Sort by expiry date or amount.
- Add, view, edit, and delete gift cards.
- Mark an active card as used.
- Separate view for cards marked as used.
- Client-side and Mongoose validation for required fields, positive amounts, and valid date order.
- Consistent API success and error responses.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4, Axios, Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose 9 |
| Testing | Jest, Supertest |
| Development tooling | npm, OpenRouter/Code0 VS Code Extension during development |

## Application Architecture

```text
Browser (React)
    |
    | Axios HTTP/JSON
    v
Express API
    |
    | Mongoose
    v
MongoDB
```

The frontend is organized into pages, reusable components, layouts, services, and utility functions. The backend uses routes, controllers, Mongoose models, middleware, configuration, and expiry utilities. The `/api` prefix separates frontend application routes from backend API routes.

## Project Structure

```text
GiftWatch/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboardController.js
│   │   └── giftCardController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── GiftCard.js
│   ├── routes/
│   │   ├── dashboardRoutes.js
│   │   └── giftCardRoutes.js
│   ├── tests/
│   ├── utils/
│   │   └── expiry.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── TESTING.md
│   └── code0-evidence/
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas cluster
- Git

### Frontend setup

```bash
cd frontend
npm install
```

Create `frontend/.env` from the safe template:

```bash
cp .env.example .env
```

On Windows Command Prompt, if `cp` is unavailable, copy `.env.example` to `.env` manually.

### Backend setup

```bash
cd backend
npm install
```

Create `backend/.env` from the safe template:

```bash
cp .env.example .env
```

Do not commit the real `.env` file or MongoDB credentials.

## MongoDB and Environment Configuration

### Backend environment variables

`backend/.env.example` contains placeholders only:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/<database_name>
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

| Variable | Purpose |
|---|---|
| `PORT` | Port used by the Express server |
| `MONGODB_URI` | MongoDB connection string |
| `NODE_ENV` | Environment name |
| `FRONTEND_URL` | Allowed frontend origin for CORS |

For MongoDB Atlas, replace `<database_name>` with a database name and use the connection string supplied by your Atlas cluster. Keep the username, password, and other credentials private.

### Frontend environment variables

`frontend/.env.example` contains:

```env
VITE_API_URL=http://localhost:5000/api
```

The Axios service also falls back to `http://localhost:5000/api` when `VITE_API_URL` is not set.

## Running the Complete Application

Start MongoDB first, then start each application process in a separate terminal.

### Terminal 1: backend

```bash
cd backend
npm run dev
```

The backend starts on `http://localhost:5000` by default and exposes health endpoint `GET /api/health`.

### Terminal 2: frontend

```bash
cd frontend
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

### Package scripts

| Location | Script | Command |
|---|---|---|
| Backend | Development/start | `npm run dev` or `npm start` |
| Backend | Tests | `npm test` |
| Frontend | Development | `npm run dev` |
| Frontend | Production build | `npm run build` |
| Frontend | Preview build | `npm run preview` |
| Frontend | Lint | `npm run lint` |

## API Overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/gift-cards` | Create a gift card |
| GET | `/gift-cards` | List gift cards |
| GET | `/gift-cards/:id` | Get one gift card |
| PUT | `/gift-cards/:id` | Update a gift card |
| DELETE | `/gift-cards/:id` | Delete a gift card |
| PATCH | `/gift-cards/:id/use` | Mark a gift card as used |
| GET | `/dashboard/stats` | Get dashboard statistics |

Example create-card payload:

```json
{
  "cardName": "Birthday Gift Card",
  "brand": "Amazon",
  "amount": 2500,
  "receivedDate": "2026-12-31",
  "expiryDate": "2027-01-15",
  "category": "Shopping",
  "description": "Birthday gift"
}
```

API success responses include `success: true`. Validation and lookup failures return `success: false` with a descriptive `message`.

## Gift Card Data Model

The Mongoose `GiftCard` model contains:

| Field | Type | Requirements |
|---|---|---|
| `cardName` | String | Required and trimmed |
| `brand` | String | Required and trimmed |
| `amount` | Number | Required and greater than zero |
| `receivedDate` | Date | Required |
| `expiryDate` | Date | Required and not earlier than `receivedDate` |
| `category` | Enum | Shopping, Food, Entertainment, Travel, Fashion, Electronics, or Other |
| `description` | String | Optional |
| `isUsed` | Boolean | Defaults to false |
| `usedAt` | Date | Set by the mark-used operation |

Expiry status is calculated by local calendar date:

| Remaining days | Status |
|---|---|
| More than 7 | Active |
| 4–7 | Expiring Soon |
| 1–3 | Urgent |
| 0 | Expires Today |
| Less than 0 | Expired |
| `isUsed: true` | Used |

## Application Screenshots

No separate GiftWatch application screenshots were found in the repository or supplied attachments. The repository currently contains Code0 interaction evidence in `docs/code0-evidence/` and the frontend source asset `frontend/src/assets/hero.png`, which is a decorative illustration rather than an application screenshot.

When application screenshots are available, place them under `docs/screenshots/` and link them here. This README does not fabricate application images.

## Testing and Debugging

### Automated verification

Run the backend test suite:

```bash
cd backend
npm test
```

The suite uses Jest and Supertest to cover:

- API health response.
- Unknown route handling.
- Invalid MongoDB-style object IDs.
- Dashboard totals and status calculations.
- Expiry date boundaries.

The frontend production build and backend tests can be run independently:

```bash
cd frontend
npm run build
npm run lint
```

### Manual testing approach

1. Start MongoDB, the backend, and the frontend.
2. Add cards for active, expiring-soon, urgent, today, expired, and used states.
3. Confirm dashboard counts and value calculations.
4. Search and filter cards by name, brand, category, and status.
5. Sort cards by expiry date and amount.
6. Edit and delete cards.
7. Mark cards as used and confirm they appear in the Used Cards view.
8. Test invalid amounts, missing fields, invalid IDs, and expiry-before-received dates.
9. Confirm API and CORS behavior using valid and invalid requests.

## Independent Verification

The implementation was checked independently rather than assumed from AI suggestions:

- Verified both `package.json` files and their scripts.
- Verified frontend routes and React pages.
- Verified frontend API service endpoints.
- Verified backend route registrations and controller behavior.
- Verified Mongoose schema fields, validators, indexes, and used-card validation.
- Verified dashboard calculations against the implementation and unit tests.
- Verified expiry boundary values using the test suite.
- Ran the frontend production build successfully.
- Ran all backend Jest tests successfully: 3 suites and 12 tests passed.
- Reviewed `.env.example` files and excluded real `.env` content from documentation.

## AI Development Experience – Code0 VS Code Extension

Five Code0 interaction screenshots were provided and inspected. They show development discussions and commands around API documentation, project architecture, backend test investigation, MongoDB schema design, and an external provider stop. The following activities organize the evidence without overstating Code0's role or claiming changes that are not visible or verified.

### Activity 1 – API Endpoint Review

**Development task/problem:** Review the expected HTTP interface and response structure for GiftWatch.

**How Code0 was used:** The Code0 prompt asks to document endpoint methods and response formats for health checks, gift-card CRUD operations, mark-used behavior, and dashboard statistics.

**What Code0 suggested or helped with:** The screenshot shows a Code0 response containing a structured endpoint table with `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` examples and JSON-style success envelopes.

**What I independently verified:** I checked `backend/server.js`, `giftCardRoutes.js`, `dashboardRoutes.js`, and the controllers. The README and API documentation now reflect the actual implemented routes. The screenshot did not demonstrate database or browser success.

**Final outcome:** The project has one documented API overview aligned with the source routes.

![Code0 API endpoint documentation review](docs/code0-evidence/case1.png)

*Figure 1 — Code0 interaction reviewing the documented GiftWatch API endpoints and response formats.*

### Activity 2 – Frontend Architecture Review

**Development task/problem:** Understand and document the frontend folder structure and component responsibilities.

**How Code0 was used:** The Code0 conversation asked for an architecture overview and showed a directory-oriented response for `frontend/src`.

**What Code0 suggested or helped with:** It identified the entry points, layout, pages, shared components, and gift-card form structure.

**What I independently verified:** I inspected `main.jsx`, `App.jsx`, layout, page components, services, form validation, and utilities to confirm the actual implementation.

**Final outcome:** The README's architecture and project structure describe the verified React/Vite layout rather than assuming additional components or frameworks.

![Code0 frontend architecture review](docs/code0-evidence/case2.png)

*Figure 2 — Code0 interaction displaying the frontend directory structure and page organization.*

### Activity 3 – Backend Test and Validation Investigation

**Development task/problem:** Investigate how the backend calculates dashboard and expiry behavior and identify likely test coverage.

**How Code0 was used:** The screenshot shows Code0 running commands and searching backend directories for environment, validators, and test files. It also discussed including total cards, active cards, expiring cards, urgent cards, expiry-day boundaries, invalid input, API errors, and MongoDB persistence in independent verification.

**What Code0 suggested or helped with:** It provided a verification checklist and identified relevant source areas such as the dashboard controller, expiry utility, validators, and tests.

**What I independently verified:** I inspected the dashboard and expiry utilities and ran `npm test`. The result was 3 passing suites and 12 passing tests.

**Final outcome:** The testing documentation is based on the actual test suite and its verified results.

![Code0 backend test investigation](docs/code0-evidence/case3.png)

*Figure 3 — Code0 interaction searching backend files and discussing verification of dashboard and expiry behavior.*

### Activity 4 – MongoDB GiftCard Schema Review

**Development task/problem:** Review the MongoDB model fields and validation requirements for gift cards.

**How Code0 was used:** The Code0 prompt asked for a Mongoose schema analysis with field types, defaults, required flags, and comments.

**What Code0 suggested or helped with:** The screenshot shows a field table covering `cardName`, `brand`, `amount`, `receivedDate`, `expiryDate`, `category`, `description`, and `isUsed`, and also notes the floating-point precision concern for monetary values.

**What I independently verified:** I checked `backend/models/GiftCard.js` and found the same core fields, enum categories, required validators, positive amount rule, and expiry-date relationship. The project stores `amount` as a Mongoose `Number`, so that precision consideration remains relevant.

**Final outcome:** The README accurately documents the implemented model without claiming unsupported schema changes.

![Code0 MongoDB schema review](docs/code0-evidence/case4.png)

*Figure 4 — Code0 interaction reviewing the GiftCard Mongoose field types and defaults.*

### Activity 5 – External Provider Interruption

**Development task/problem:** Continue the backend verification and dashboard review discussed in the Code0 conversation.

**How Code0 was used:** The final screenshot shows Code0 attempting to continue the request, while a UI message reports that the OpenRouter provider stopped with an error. The visible provider message says the free-model daily request limit or credit state prevented the request.

**What Code0 suggested or helped with:** No completed fix or source result is visible in this interrupted step; the provider message only reports that its external request could not continue.

**What I independently verified:** I did not treat the interruption as a successful implementation or test result. I inspected the source directly and ran the backend tests and frontend build outside that provider request.

**Final outcome:** The project verification was completed independently, and the README records the provider interruption transparently rather than presenting it as a code result.

![Code0 provider interruption](docs/code0-evidence/case5.png)

*Figure 5 — Code0 provider interruption shown during the backend and dashboard verification activity.*

## Known Limitations

- MongoDB credentials are not stored or exposed in the repository. A live database connection could not be verified without local or Atlas configuration.
- No separate GiftWatch application screenshots were supplied or found.
- The dashboard and expiry calculations rely on the server's current date.
- The gift-card amount is stored as a JavaScript/Mongoose `Number`, not a dedicated decimal or integer currency type.
- The application does not implement authentication or per-user card isolation.
- The layout includes notification and profile controls, but no notification or profile backend is implemented.
- The external provider used during Code0 development can stop because of free-model rate limits or credit restrictions.

## Author

- **Name:** Gangadhar Reddy Sagam
- **Repository:** [Gangadhar0248/Firgga-assignment](https://github.com/Gangadhar0248/Firgga-assignment)
