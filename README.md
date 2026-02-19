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

1.  **Clone and Setup**
    ```bash
    git clone https://github.com/Saanvirajput/POLICYHUB.git
    cd POLICYHUB
    ./setup.sh
    # Follow instructions to configure .env files if needed
    ```

2.  **Run Application**
    ```bash
    npm run dev
    ```
    
    This will start all services concurrently:
    -   **Backend API**: http://localhost:5001
    -   **Client App**: http://localhost:5173
    -   **Admin Panel**: http://localhost:5174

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

## 🌿 Branching Strategy

We follow a **GitFlow-inspired** model:

| Branch | Purpose | Deploys To |
|--------|---------|------------|
| `main` | Production-ready, stable code | 🟢 Production |
| `staging` | Pre-production testing & QA | 🟡 Staging / UAT |
| `develop` | Active integration of all features | 🔵 Dev Server |
| `feature/*` | Individual new features | Local only |
| `release/*` | Release preparation & final fixes | Staging → Main |
| `hotfix/*` | Urgent production bug fixes | 🔴 Direct to Main |

**Flow:** `feature/*` → `develop` → `staging` → `main`

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full workflow, PR rules, and commit conventions.

## 📝 License

MIT

## 👥 Contributing

We welcome contributions from the community! To contribute, please follow these steps:

1.  **Fork the repository.**
2.  **Clone your forked repository:**
    ```bash
    git clone https://github.com/Saanvirajput/POLICYHUB.git
    cd POLICYHUB
    ```
3.  **Create a new branch** for your feature or bug fix (e.g., `feature/add-user-roles` or `bugfix/fix-login-issue`).
    ```bash
    git checkout -b feature/your-feature-name develop
    ```
4.  **Make your changes.**
5.  **Commit your changes** with a clear and descriptive commit message.
    ```bash
    git commit -m "feat: Add new user roles management"
    ```
6.  **Push your branch** to your forked repository.
    ```bash
    git push origin feature/your-feature-name
    ```
7.  **Open a Pull Request** against the `develop` branch of the original repository.
    -   Ensure your PR description clearly explains the changes you've made.
    -   Reference any related issues.
    -   Ensure all tests pass.

Thank you for helping improve PolicyHub!