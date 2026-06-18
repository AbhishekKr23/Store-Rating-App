# Store Rating Platform

Full-stack web application for submitting and managing store ratings with role-based access control.

## Tech Stack

- **Backend:** Express.js, Prisma ORM, JWT authentication
- **Database:** MySQL
- **Frontend:** React (Vite), React Router, Material UI

## Features

### System Administrator
- Dashboard with total users, stores, and ratings
- Create users (admin, normal user, store owner)
- Create stores and assign store owners
- View/filter/sort users and stores
- View user details including store owner ratings

### Normal User
- Sign up and log in
- Browse and search stores by name/address
- Submit and modify ratings (1-5)
- Change password

### Store Owner
- View average store rating
- View users who submitted ratings
- Change password

## Validation Rules

- **Name:** 20-60 characters
- **Address:** max 400 characters
- **Password:** 8-16 characters, at least one uppercase letter and one special character (`!@#$%^&*`)
- **Email:** standard email format

## Setup

### Prerequisites

- Node.js 18+
- MySQL server running locally

### 1. Database

Create a MySQL database:

```sql
CREATE DATABASE store_rating_db;
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/store_rating_db"
JWT_SECRET=your_jwt_secret_key
```

Run migrations and seed data:

```bash
npm run db:setup
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Seed Accounts

After running `npm run db:seed` in the backend:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@storerating.com | Admin@123 |
| Store Owner | owner@storerating.com | Owner@123 |

Normal users can register from the signup page.

## API Overview

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| PUT | `/api/auth/change-password` | Authenticated |
| GET | `/api/admin/dashboard` | Admin |
| GET/POST | `/api/admin/users` | Admin |
| GET | `/api/admin/users/:id` | Admin |
| GET/POST | `/api/admin/stores` | Admin |
| GET | `/api/admin/store-owners` | Admin |
| GET | `/api/user/stores` | User |
| POST/PUT | `/api/user/rating` | User |
| GET | `/api/owner/dashboard` | Owner |

## Project Structure

```
store-rating-app/
├── backend/
│   └── src/
│       ├── controllers/
│       ├── middleware/
│       ├── prisma/
│       ├── routes/
│       └── utils/
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        ├── routes/
        ├── services/
        └── utils/
```
