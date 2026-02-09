# PolicyHub

A comprehensive policy management platform with full-stack architecture.

## 🏗️ Project Structure

```
POLICYHUB/
├── .github/              # GitHub workflows and CI/CD
├── admin/                # Admin dashboard (React)
├── backend/              # Express.js API server
├── business/             # Business logic and services
├── client/               # Client frontend (React + Vite)
├── docs/                 # Documentation
├── policy-management/    # Policy templates and plugins
└── uploads/              # File uploads storage
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- MongoDB 6+

### Installation & Setup

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd POLICYHUB
   ./setup.sh
   # Follow instructions to configure .env files if needed
   ```

2. **Run Application**
   ```bash
   npm run dev
   ```
   
   This will start all services concurrently:
   - **Backend API**: http://localhost:5001
   - **Client App**: http://localhost:5173
   - **Admin Panel**: http://localhost:5174

   *Note: Output from all services will be streamed to your terminal.*

## 📚 Features

- ✅ User Authentication (JWT)
- ✅ Policy CRUD Operations
- ✅ Policy Versioning
- ✅ Policy Templates
- ✅ Admin Dashboard
- ✅ Responsive Design
- ✅ RESTful API

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt

## 📖 API Documentation

See [docs/API.md](docs/API.md) for complete API documentation.

## 🔧 Individual Development

You can still run services individually if needed:

```bash
# Run backend only
cd backend && npm run dev

# Run client only
cd client && npm run dev

# Run admin only
cd admin && npm run dev
```

## 📝 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.