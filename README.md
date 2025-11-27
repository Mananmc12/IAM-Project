# SSO with Provisioning & Deprovisioning

A complete Identity and Access Management (IAM) system featuring Single Sign-On (SSO) with Keycloak, User Provisioning, Deprovisioning, Role-Based Access Control (RBAC), and Audit Logging.

## Tech Stack
- **Backend**: Node.js, Express, Sequelize, PostgreSQL
- **Frontend**: React, TailwindCSS, Vite
- **Auth**: Keycloak (OIDC)
- **Infrastructure**: Docker, Docker Compose

## Prerequisites
- Docker & Docker Compose
- Node.js (for local development)

## Getting Started

### 1. Start Infrastructure
Run the following command to start Keycloak and PostgreSQL:
```bash
docker-compose -f docker/docker-compose.yml up -d
```

### 2. Configure Keycloak
(Instructions to be added - run the setup script)

### 3. Run Application
```bash
# Backend
cd backend
npm install
npm start

# Frontend
cd frontend
npm install
npm run dev
```

## Features
- SSO Login/Logout
- Admin Dashboard
- User Provisioning/Deprovisioning
- Audit Logs
