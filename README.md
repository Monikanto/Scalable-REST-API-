# Scalable REST API & React Frontend with Authentication

A full-stack application featuring a scalable REST API backend (Node.js/Express) and a modern React frontend. Key features include JWT-based Authentication, Role-Based Access Control (RBAC), and Task management CRUD operations.

## 🚀 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite (via Prisma ORM)
- **Authentication**: JWT & bcryptjs
- **Validation**: Zod
- **Documentation**: Swagger UI

### Frontend
- **Framework**: React (Vite)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State/Routing**: React Router DOM & Context API (if needed)
- **HTTP Client**: Axios

## ✨ Features

- **User Authentication**: Secure Register and Login flows using HTTP-only practices basics (JWT storage in this demo is via localStorage for simplicity).
- **RBAC (Role-Based Access Control)**: Middleware to protect routes based on user roles (`USER`, `ADMIN`).
- **CRUD Operations**: Full Create, Read, Update, Delete capabilities for "Task" entities.
- **Protected Routes**: Frontend guards to prevent unauthorized access to the Dashboard.
- **API Documentation**: Interactive Swagger/OpenAPI documentation.

## 🛠️ Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)

## 📦 Installation & Setup

### 1. Backend Setup (Server)

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

**Database Setup**:
This project uses SQLite for easy local setup. Initialize the database and generate the Prisma client:

```bash
# Generate Prisma Client
npx prisma generate

# Run Database Migrations
npx prisma migrate dev --name init
```
*Note: If you encounter environment variable issues on Windows, `DATABASE_URL` is hardcoded to `file:./dev.db` in `prisma/schema.prisma` as a fallback.*

**Run the Server**:

```bash
npm run dev
```
- Server URL: `http://localhost:3000`
- **Swagger Docs**: `http://localhost:3000/api-docs`

---

### 2. Frontend Setup (Client)

Open a new terminal, navigate to the `client` directory, and install dependencies:

```bash
cd client
npm install
```

**Run the Frontend**:

```bash
npm run dev
```
- Client URL: `http://localhost:5173`

## 📖 Usage Guide

1.  **Register a User**: Open the Frontend URL (`http://localhost:5173`). You will be redirected to `/login`. Click "Register" to create a new account.
2.  **Login**: Use your credentials to log in. You will receive a JWT token (stored in localStorage).
3.  **Dashboard**: Once logged in, you will be taken to the Dashboard.
    - **Create Task**: Use the top form to add a new task.
    - **View Tasks**: See your list of tasks below.
    - **Delete Task**: specific tasks can be removed.
4.  **Logout**: Click the Logout button to clear your session and return to the login screen.

## 📂 Project Structure

```
root/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── api/            # Axios setup
│   │   ├── components/     # Reusable components (ProtectedRoute, etc.)
│   │   ├── pages/          # Page views (Login, Register, Dashboard)
│   │   └── App.tsx         # Main Routing
│   └── ...
│
├── server/                 # Express Backend
│   ├── prisma/             # Database Schema & Migrations
│   ├── src/
│   │   ├── controllers/    # Request Logic
│   │   ├── middleware/     # Auth, Validation, Error Handling
│   │   ├── routes/         # API Route definitions
│   │   └── server.ts       # Entry point
│   └── ...
└── README.md
```

## 🔒 Security Notes

- **Passwords** are hashed using `bcryptjs` before storage.
- **API Endpoints** are protected using a JWT verification middleware.
- **Input Validation** is enforced using `zod` schemas to prevent malformed data.
