# PolicyHub - Quick Start Guide

## 🎯 What You Have Now

A **fully functional full-stack policy management platform** with:

- ✅ **Backend API** (Express + MongoDB + JWT Auth)
- ✅ **Client Frontend** (React + TypeScript + TailwindCSS)
- ✅ **Admin Dashboard** (React + Vite)
- ✅ **Policy Templates** (Privacy Policy, Terms of Service)
- ✅ **All Pages Connected** (Home, Services, Pricing, About, Contact, Sign In, Sign Up)

---

## 🚀 Quick Setup (3 Steps)

### Option 1: Automated Setup

```bash
cd /home/raven/Downloads/POLICYHUB
./setup.sh
```

### Option 2: Manual Setup

**Step 1: Install Dependencies**
```bash
# Root
npm install

# Backend
cd backend && npm install

# Client
cd ../client && npm install

# Admin (optional)
cd ../admin && npm install
```

**Step 2: Configure Environment**
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env if needed (default values work for local development)

# Client
cd ../client
cp .env.example .env
```

**Step 3: Start Services**

```bash
# From root directory
npm run dev
```

---

## 🌐 Access Your Application

- **Backend API**: http://localhost:5001
- **Client**: http://localhost:5173
- **Admin Panel**: http://localhost:5174

---

## 🧪 Test It Out

1. **Navigate** through all pages using the header menu
2. **Sign Up** with a new account
3. **Sign In** with your credentials
4. **Check** the backend API at http://localhost:5001/health

---

## 📁 Project Structure

```
POLICYHUB/
├── backend/        → Express API (port 5001)
├── client/         → React Frontend (port 5173)
├── admin/          → Admin Dashboard (port 5174)
├── business/       → Business logic
├── policy-management/ → Templates & plugins
├── docs/           → Documentation
└── uploads/        → File storage
```

---

## 🔑 Key Features

### Authentication
- JWT-based authentication
- Secure password hashing (bcrypt)
- Token refresh on API calls
- Protected routes

### Pages (All Connected)
- Home
- Services
- Pricing
- About
- Contact
- Sign In (✅ Backend integrated)
- Sign Up (✅ Backend integrated)

### Backend API
- `POST /api/auth/signup` - Register
- `POST /api/auth/signin` - Login
- `GET /api/policies` - List policies
- `POST /api/policies` - Create policy
- `PUT /api/policies/:id` - Update policy
- `DELETE /api/policies/:id` - Delete policy

---

## 📚 Documentation

- **Full Walkthrough**: See `walkthrough.md` artifact
- **Implementation Plan**: See `implementation_plan.md` artifact
- **API Docs**: Coming soon in `docs/API.md`

---

## ⚠️ Prerequisites

- Node.js 18+
- MongoDB 6+ (local or Docker)
- npm or pnpm

**Start MongoDB:**
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or use local installation
mongod
```

---

## 🎨 Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite
- TailwindCSS 4
- Framer Motion
- React Router 7
- Axios

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT + Bcrypt
- CORS + Helmet

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Change ports in:
# - backend/.env (PORT=5001)
# - client/vite.config.ts (port: 5173)
# - admin/vite.config.ts (port: 5174)
```

**MongoDB connection error?**
```bash
# Check if MongoDB is running
pgrep mongod

# Start MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Dependencies not installing?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 🎉 You're All Set!

Your PolicyHub application is now a fully functional full-stack platform. All pages are connected, authentication works, and you're ready to build more features!

**Happy coding! 🚀**
