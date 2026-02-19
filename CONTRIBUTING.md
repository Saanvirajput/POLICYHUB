# Contributing to PolicyHub

Thank you for contributing! Please follow the branching and workflow guidelines below to keep the project organized.

---

## 🌿 Branching Strategy

We follow a **GitFlow-inspired** branching model.

```
main
 └── staging
      └── develop
           ├── feature/user-management
           ├── feature/policy-engine
           └── ...
main
 └── hotfix/fix-name
release/v1.x.x  (cut from develop, merged into main + develop)
```

### Branch Overview

| Branch | Purpose | Deploys To |
|--------|---------|------------|
| `main` | Production-ready, stable code | 🟢 Production |
| `staging` | Pre-production testing & QA | 🟡 Staging / UAT |
| `develop` | Active integration of all features | 🔵 Dev Server |
| `feature/*` | Individual new features | Local only |
| `release/*` | Release preparation & final fixes | Staging → Main |
| `hotfix/*` | Urgent production bug fixes | 🔴 Direct to Main |

---

## 🔄 Workflow

### Starting a New Feature
```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
# ... do your work ...
git push origin feature/your-feature-name
# Open a Pull Request → develop
```

### Creating a Release
```bash
git checkout develop
git pull origin develop
git checkout -b release/v1.x.x
# Bump version, update changelog...
git push origin release/v1.x.x
# Open a PR → main AND → develop
```

### Hotfixing Production
```bash
git checkout main
git pull origin main
git checkout -b hotfix/description-of-fix
# Fix the bug...
git push origin hotfix/description-of-fix
# Open a PR → main AND → develop
```

---

## 🔀 Pull Request Rules

- **Features** → PR into `develop`
- **Releases** → PR into `main` (then merge back into `develop`)
- **Hotfixes** → PR into `main` (then merge back into `develop`)
- **Never** push directly to `main` or `staging`
- All PRs require at least **1 review** before merging

---

## 📝 Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add policy renewal reminder emails
fix: resolve JWT token expiry bug
docs: update API documentation
chore: upgrade dependencies
refactor: simplify policy calculation logic
```

---

## 🚀 Deployment Pipeline

```
feature/* → develop → staging → main
                                  ↓
                            Production Deploy
```

| Environment | Branch | URL |
|-------------|--------|-----|
| Development | `develop` | localhost |
| Staging / UAT | `staging` | (staging URL) |
| Production | `main` | (production URL) |
