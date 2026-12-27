# BankCore

**Full-stack banking simulation · Microservices · React · PostgreSQL**

An educational banking system demonstrating domain separation, REST API integration, JWT authentication, account and transaction workflows, a React dashboard, and containerised backend services.

[Architecture](#architecture) · [Local setup](#local-development-setup) · [API reference](#api-documentation) · [Tests](#testing) · [Portfolio](https://evansthedev.vercel.app)

> **Demo scope:** This is a learning and portfolio project, not a production banking system. It uses simulated funds. Use local test data only; production deployment, security hardening and regulatory compliance are outside the verified scope.

## Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Environment Variables](#environment-variables)
- [Local Development Setup](#local-development-setup)
- [Running With Docker](#running-with-docker)
- [API Documentation](#api-documentation)
  - [Auth Service](#auth-service-api)
  - [Transaction Service](#transaction-service-api)
- [Frontend](#frontend)
- [Testing](#testing)
- [Logging](#logging)
- [AWS Deployment](#aws-deployment)
- [Database Schema](#database-schema)
- [Git Workflow](#git-workflow)
- [Roadmap](#roadmap)

---

## Project Overview

BankCore simulates the core infrastructure of a digital bank. It is split into two independent backend services that communicate over HTTP:

- **Auth Service** — handles user registration, login, JWT issuance, and role management
- **Transaction Service** — handles bank accounts, deposits, withdrawals, transfers, and transaction history

A React frontend consumes both services and provides a full banking dashboard for customers and an admin panel for administrators.

The two backend services and databases are configured for Docker Compose with Nginx as an API reverse proxy. The React frontend currently runs separately using Vite; the frontend proxy route is disabled in the checked-in configuration. AWS deployment notes below describe a possible deployment approach, not a verified live service.

---

## Architecture

```mermaid
flowchart LR
    UI[React and TypeScript client] --> AUTH[Auth service]
    UI --> TX[Transaction service]
    PROXY[Nginx API proxy] --> AUTH
    PROXY --> TX
    AUTH --> ADB[(Auth PostgreSQL)]
    TX --> TDB[(Transaction PostgreSQL)]
```

The Vite client uses configurable API base URLs. Each backend service owns its own database; the transaction service validates JWTs for protected requests. Nginx can proxy API traffic. The current compose configuration does not serve the Vite client.

## Tech Stack

| Layer | Technology |
|---|---|
| Auth Service | Node.js, Express.js, PostgreSQL, JWT, bcrypt |
| Transaction Service | Node.js, Express.js, PostgreSQL, JWT |
| Frontend | React, Vite, TypeScript, Tailwind CSS, React Query, Recharts |
| Containerisation | Docker, docker-compose |
| Reverse Proxy | Nginx |
| Deployment | Docker Compose; AWS EC2 deployment guide |
| Testing | Jest, Supertest |
| Logging | Winston |
| Version Control | Git, GitHub |

---

## Repository Structure

```
bankcore/
│
├── auth-service/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── auth.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── validate.middleware.js
│   │   ├── routes/
│   │   │   └── auth.routes.js
│   │   ├── db/
│   │   │   ├── index.js
│   │   │   └── migrate.js
│   │   ├── utils/
│   │   │   └── logger.js
│   │   └── app.js
│   ├── tests/
│   │   └── auth.test.js
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── transaction-service/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── account.controller.js
│   │   │   └── transaction.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── validate.middleware.js
│   │   ├── routes/
│   │   │   ├── account.routes.js
│   │   │   └── transaction.routes.js
│   │   ├── db/
│   │   │   ├── index.js
│   │   │   └── migrate.js
│   │   ├── utils/
│   │   │   └── logger.js
│   │   └── app.js
│   ├── tests/
│   │   ├── account.test.js
│   │   └── transaction.test.js
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.api.ts
│   │   │   └── transaction.api.ts
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   └── Table.tsx
│   │   │   ├── TransactionTable.tsx
│   │   │   ├── BalanceCard.tsx
│   │   │   └── Navbar.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Deposit.tsx
│   │   │   ├── Withdraw.tsx
│   │   │   ├── Transfer.tsx
│   │   │   ├── History.tsx
│   │   │   └── Admin.tsx
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   └── useAccount.ts
│   │   ├── store/
│   │   │   └── auth.store.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   └── package.json
│
├── nginx/
│   └── nginx.conf
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Environment Variables

### auth-service/.env.example

```env
PORT=4001
DATABASE_URL=postgresql://postgres:password@auth_db:5432/auth_db
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### transaction-service/.env.example

```env
PORT=4002
DATABASE_URL=postgresql://postgres:password@transaction_db:5432/transaction_db
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

### client/.env.example

```env
VITE_AUTH_API_URL=http://localhost:4001
VITE_TRANSACTION_API_URL=http://localhost:4002
```

> **Important:** Never commit `.env` files. Copy `.env.example` to `.env` and fill in your values.

---

## Local Development Setup

### Prerequisites

- Node.js v18+
- PostgreSQL installed locally (or use Docker)
- Git

### Step 1 — Clone the repository

```bash
git clone https://github.com/Evanz-12/bankcore.git
cd bankcore
```

### Step 2 — Set up Auth Service

```bash
cd auth-service
cp .env.example .env
# Fill in your .env values
npm install
npm run migrate
npm run dev
# Runs on http://localhost:4001
```

### Step 3 — Set up Transaction Service

```bash
cd ../transaction-service
cp .env.example .env
# Fill in your .env values
npm install
npm run migrate
npm run dev
# Runs on http://localhost:4002
```

### Step 4 — Set up React Frontend

```bash
cd ../client
cp .env.example .env
# Fill in your .env values
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## Running With Docker

The checked-in `docker-compose.yml` starts both PostgreSQL databases, the authentication and transaction services, and Nginx. Start the client separately.

1. Review `docker-compose.yml` and configure local-only database credentials and a unique shared JWT signing secret before starting. Never commit real secrets.
2. Start the containers:

   ```bash
   docker compose up --build -d
   docker compose ps
   ```

3. Run the migrations if the databases have not been initialised:

   ```bash
   docker compose exec auth-service npm run migrate
   docker compose exec transaction-service npm run migrate
   ```

4. Start the Vite client in a separate terminal:

   ```bash
   cd client
   npm install
   npm run dev
   ```

   Open the URL printed by Vite. The client defaults to the auth API at port 4001 and transaction API at port 4002; override these with `VITE_AUTH_API_URL` and `VITE_TRANSACTION_API_URL` when needed.

5. Stop the containers using `docker compose down`. Add `-v` only when intentionally deleting all local database volumes.

The Nginx configuration forwards `/auth/` and `/api/` to the respective backend services. Its frontend location is commented out. Do not expose this demonstration stack or its database ports to the public internet.

---

## API Documentation

All protected routes require the header:
```
Authorization: Bearer <token>
```

---

### Auth Service API

**Direct base URL:** `http://localhost:4001` (use the `/auth/` prefix only when accessing the Nginx proxy).

---

#### POST /register

Register a new user.

**Request Body:**
```json
{
  "name": "Evans Aikhenomian",
  "email": "evans@example.com",
  "password": "securepassword123",
  "role": "customer"
}
```

**role** accepts: `customer` or `admin`

**Success Response — 201:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "name": "Evans Aikhenomian",
    "email": "evans@example.com",
    "role": "customer",
    "created_at": "2026-06-08T10:00:00Z"
  }
}
```

**Error Responses:**
- `400` — Validation error (missing fields, invalid email)
- `409` — Email already registered

---

#### POST /login

Login and receive a JWT token.

**Request Body:**
```json
{
  "email": "evans@example.com",
  "password": "securepassword123"
}
```

**Success Response — 200:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "Evans Aikhenomian",
    "email": "evans@example.com",
    "role": "customer"
  }
}
```

**Error Responses:**
- `400` — Missing fields
- `401` — Invalid credentials

---

#### GET /me

Get the currently authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`

**Success Response — 200:**
```json
{
  "id": "uuid",
  "name": "Evans Aikhenomian",
  "email": "evans@example.com",
  "role": "customer",
  "created_at": "2026-06-08T10:00:00Z"
}
```

**Error Responses:**
- `401` — No token or invalid token

---

#### POST /logout

Logout the current user (client-side token removal).

**Headers:** `Authorization: Bearer <token>`

**Success Response — 200:**
```json
{
  "message": "Logged out successfully"
}
```

---

### Transaction Service API

**Base URL:** `http://localhost:4002`

All routes are protected — JWT required.

---

#### POST /accounts

Create a new bank account for the authenticated user.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "account_type": "savings"
}
```

**account_type** accepts: `savings` or `current`

**Success Response — 201:**
```json
{
  "message": "Account created successfully",
  "account": {
    "id": "uuid",
    "user_id": "uuid",
    "account_number": "2034567891",
    "account_type": "savings",
    "balance": "0.00",
    "created_at": "2026-06-08T10:00:00Z"
  }
}
```

---

#### GET /accounts/:id

Get account details and current balance.

**Headers:** `Authorization: Bearer <token>`

**Success Response — 200:**
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "account_number": "2034567891",
  "account_type": "savings",
  "balance": "50000.00",
  "created_at": "2026-06-08T10:00:00Z"
}
```

**Error Responses:**
- `403` — Account does not belong to authenticated user
- `404` — Account not found

---

#### GET /accounts

Get all accounts belonging to the authenticated user.

**Headers:** `Authorization: Bearer <token>`

**Success Response — 200:**
```json
{
  "accounts": [
    {
      "id": "uuid",
      "account_number": "2034567891",
      "account_type": "savings",
      "balance": "50000.00"
    }
  ]
}
```

---

#### POST /transactions/deposit

Deposit funds into an account.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "account_id": "uuid",
  "amount": 10000
}
```

**Success Response — 200:**
```json
{
  "message": "Deposit successful",
  "transaction": {
    "id": "uuid",
    "type": "deposit",
    "amount": "10000.00",
    "balance_after": "60000.00",
    "created_at": "2026-06-08T10:00:00Z"
  }
}
```

**Error Responses:**
- `400` — Amount must be greater than 0
- `403` — Account does not belong to user
- `404` — Account not found

---

#### POST /transactions/withdraw

Withdraw funds from an account.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "account_id": "uuid",
  "amount": 5000
}
```

**Success Response — 200:**
```json
{
  "message": "Withdrawal successful",
  "transaction": {
    "id": "uuid",
    "type": "withdrawal",
    "amount": "5000.00",
    "balance_after": "55000.00",
    "created_at": "2026-06-08T10:00:00Z"
  }
}
```

**Error Responses:**
- `400` — Insufficient funds
- `400` — Amount must be greater than 0
- `403` — Account does not belong to user
- `404` — Account not found

---

#### POST /transactions/transfer

Transfer funds between two accounts.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "from_account_id": "uuid",
  "to_account_number": "2034567892",
  "amount": 2000
}
```

**Success Response — 200:**
```json
{
  "message": "Transfer successful",
  "transaction": {
    "id": "uuid",
    "type": "transfer",
    "amount": "2000.00",
    "from_account": "2034567891",
    "to_account": "2034567892",
    "balance_after": "53000.00",
    "created_at": "2026-06-08T10:00:00Z"
  }
}
```

**Error Responses:**
- `400` — Insufficient funds
- `400` — Cannot transfer to same account
- `403` — Source account does not belong to user
- `404` — Source or destination account not found

---

#### GET /transactions/history/:accountId

Get full transaction history for an account.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` — page number (default: 1)
- `limit` — results per page (default: 20)
- `type` — filter by type: `deposit`, `withdrawal`, `transfer` (optional)

**Success Response — 200:**
```json
{
  "transactions": [
    {
      "id": "uuid",
      "type": "deposit",
      "amount": "10000.00",
      "balance_after": "60000.00",
      "created_at": "2026-06-08T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45
  }
}
```

---

#### GET /transactions/admin/all

Admin only — get all transactions across all accounts.

**Headers:** `Authorization: Bearer <token>` (admin role required)

**Success Response — 200:**
```json
{
  "transactions": [...],
  "pagination": { "page": 1, "limit": 20, "total": 200 }
}
```

**Error Responses:**
- `403` — Admin access required

---

## Frontend

**Stack:** React + Vite + TypeScript + Tailwind CSS + React Query + Recharts + Zustand

### Pages

| Page | Route | Access |
|---|---|---|
| Login | `/login` | Public |
| Register | `/register` | Public |
| Dashboard | `/dashboard` | Customer |
| Deposit | `/deposit` | Customer |
| Withdraw | `/withdraw` | Customer |
| Transfer | `/transfer` | Customer |
| Transaction History | `/history` | Customer |
| Admin Panel | `/admin` | Admin only |

### Dashboard Features

- Balance card showing current balance
- Recent transactions list (last 5)
- Line chart of balance over time (Recharts)
- Quick action buttons: Deposit, Withdraw, Transfer

### Admin Panel Features

- Table of all users
- Table of all accounts with balances
- Table of all transactions with filtering

### Auth Flow

- JWT stored in `localStorage`
- Zustand store holds user state
- React Query handles all API calls with caching
- Protected routes redirect to `/login` if no token
- Role-based routing — admin sees `/admin`, customer sees `/dashboard`

---

## Testing

Tests are written with **Jest** and **Supertest**.

### Run Auth Service tests

```bash
cd auth-service
npm test
```

### Run Transaction Service tests

```bash
cd transaction-service
npm test
```

### Test Coverage

**Auth Service tests (auth.test.js):**
- Register with valid data — expect 201
- Register with duplicate email — expect 409
- Register with missing fields — expect 400
- Login with valid credentials — expect 200 + token
- Login with wrong password — expect 401
- GET /auth/me with valid token — expect 200
- GET /auth/me with no token — expect 401

**Transaction Service tests:**

account.test.js:
- Create account with valid token — expect 201
- Create account with no token — expect 401
- Get account by id — expect 200
- Get account that belongs to different user — expect 403

transaction.test.js:
- Deposit valid amount — expect 200
- Deposit zero amount — expect 400
- Withdraw valid amount — expect 200
- Withdraw more than balance — expect 400
- Transfer between two accounts — expect 200
- Transfer to non-existent account — expect 404

---

## Logging

Both services use **Winston** for structured logging.

### Log Levels

- `info` — successful requests, transactions completed
- `warn` — failed login attempts, insufficient funds attempts
- `error` — unhandled errors, database failures

### Log Format

```json
{
  "level": "info",
  "message": "Deposit completed",
  "accountId": "uuid",
  "amount": 10000,
  "timestamp": "2026-06-08T10:00:00Z"
}
```

### Logger Setup (utils/logger.js)

```javascript
const { createLogger, format, transports } = require('winston');

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' })
  ]
});

module.exports = logger;
```

---

## Database Schema

### Auth DB

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Transaction DB

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  account_number VARCHAR(10) UNIQUE NOT NULL,
  account_type VARCHAR(20) NOT NULL DEFAULT 'savings' CHECK (account_type IN ('savings', 'current')),
  balance NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  from_account_id UUID REFERENCES accounts(id),
  to_account_id UUID REFERENCES accounts(id),
  type VARCHAR(20) NOT NULL CHECK (type IN ('deposit', 'withdrawal', 'transfer')),
  amount NUMERIC(15, 2) NOT NULL,
  balance_after NUMERIC(15, 2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'failed')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_transactions_from_account ON transactions(from_account_id);
CREATE INDEX idx_transactions_to_account ON transactions(to_account_id);
CREATE INDEX idx_transactions_created_at ON transactions(created_at);
```

---

## AWS Deployment

Deployment is a separate step from local development. The current Compose configuration is a backend-oriented demo, not a hardened public deployment.

Before exposing a hosted environment, use a dedicated development account and test data, configure secrets outside the repository, restrict database and service ports to private networks, add HTTPS and verify access control. Build and serve the frontend separately or configure a reviewed frontend container and proxy route.

A live AWS instance and successful production deployment have not been verified as part of this documentation refresh.

---

## Git Workflow

### Initial setup

```bash
git init
git remote add origin https://github.com/Evanz-12/bankcore.git
```

### Recommended branch structure

```
main          — production-ready code only
develop       — integration branch
feature/*     — individual features
```

### Example workflow

```bash
git checkout -b feature/auth-service
# build and commit
git push origin feature/auth-service
# open pull request into develop
```

### .gitignore

```
node_modules/
.env
logs/
dist/
.DS_Store
*.pem
```

---

## Roadmap

- [ ] Auth Service — register, login, JWT, /me endpoint
- [ ] Transaction Service — accounts CRUD
- [ ] Transaction Service — deposit, withdraw, transfer
- [ ] Transaction Service — history with pagination
- [ ] React Frontend — auth pages (login, register)
- [ ] React Frontend — dashboard with balance and chart
- [ ] React Frontend — deposit, withdraw, transfer forms
- [ ] React Frontend — transaction history table
- [ ] React Frontend — admin panel
- [ ] Docker setup — all services containerised
- [ ] Nginx reverse proxy configured
- [ ] Jest tests — auth service (7 tests)
- [ ] Jest tests — transaction service (8 tests)
- [ ] Winston logging — both services
- [ ] AWS EC2 deployment
- [ ] README and screenshots

---

## Author

**Evans Onosetale Aikhenomian**
Full-Stack Developer | Lagos, Nigeria
[evansthedev.vercel.app](https://evansthedev.vercel.app) · [GitHub](https://github.com/Evanz-12) · [LinkedIn](https://www.linkedin.com/in/evans-aikhenomian-9391b6252)
