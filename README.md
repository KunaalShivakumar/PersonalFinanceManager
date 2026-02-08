# SmartSpend – Personal Financial Manager

SmartSpend is a full-stack personal finance manager for tracking expenses, budgets, and AI-powered spending insights. The app offers secure authentication, expense logging, dashboards, reporting, and CSV exports.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcrypt
- **Charts:** Chart.js (via react-chartjs-2)

## Features
- Secure signup/login with JWT authentication
- Expense CRUD with filtering by date, category, month, and year
- Dashboard analytics: monthly/yearly totals, category breakdown, trends
- Monthly budget tracking with alerts
- AI-powered insights with linear regression predictions
- Reports summary with CSV export
- Dark/light mode toggle

## Project Structure
```
smartspend/
├── client/            # React app
├── server/            # Express API
├── .gitignore
└── package.json       # Root scripts/workspaces
```

## Setup
### 1) Install dependencies
```bash
npm install
```

### 2) Configure environment variables
Create `.env` files based on the examples:
- `server/.env.example` → `server/.env`
- `client/.env.example` → `client/.env`

### 3) Seed demo data (optional)
```bash
npm run seed
```
Demo credentials: `demo@smartspend.app` / `password123`.

### 4) Run the app
```bash
npm run dev
```
- Client: http://localhost:5173
- API: http://localhost:5000

## API Overview
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/dashboard`
- `GET /api/expenses` + filters (`category`, `startDate`, `endDate`, `month`, `year`)
- `POST /api/expenses`
- `PUT /api/expenses/:id`
- `DELETE /api/expenses/:id`
- `GET /api/budget`
- `PUT /api/budget`
- `GET /api/reports/summary`
- `GET /api/reports/export?month=MM&year=YYYY`
- `GET /api/insights`

## Notes
- Ensure MongoDB is running locally (or use a remote URI).
- The API expects the `Authorization: Bearer <token>` header for protected routes.
