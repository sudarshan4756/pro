# Forge AI: Enterprise-Grade AI SaaS Platform

Forge AI is an advanced, production-ready AI SaaS platform that automatically generates, tests, and deploys fully functional web applications and mobile apps from a single user prompt.

It employs a **hierarchical Multi-Agent Orchestrator** to coordinate planning, layout designs, frontend Next.js generation, backend Express routing, Prisma models, and Expo navigation scaffolds.

---

## Workspace Architecture

```
forge-ai/
├── apps/
│   ├── web/                # Next.js Web Client & SaaS Console (Sidebar, Chat, Billing, Keys)
│   ├── admin-panel/        # Next.js Admin Backoffice (System Stats, User tables, Audits)
│   ├── api/                # Express.js REST + GraphQL backend with JWT Auth & Websockets
│   ├── ai-services/        # Python FastAPI Multi-Agent Orchestration & RAG memory
│   ├── mobile-builder/     # Expo / React Native App generator with QR codes
│   └── deployment-engine/  # CI/CD Sandbox deployer simulator
│
├── packages/
│   ├── ui/                 # Custom component library (Framer Motion, Tailwind, Lucide)
│   ├── shared/             # Common TypeScript interfaces, DTOs, billing structures
│   └── config/             # Shared Tailwind presets and configurations
│
├── infrastructure/         # Docker, Kubernetes yaml, Terraform, Prometheus
└── scripts/                # Packaging script utilities
```

---

## ⚡ Local Setup & Running

This project uses **pnpm workspaces** and **Turborepo** to manage monorepo tasks.

### 1. Prerequisites
- **Node.js**: `v18.x` or higher
- **pnpm**: `v8.x` or higher
- **Python**: `v3.10.x` or higher (only for `ai-services` fastapi server)

### 2. Installation
Run the following command at the root of the workspace to install all dependencies:
```bash
pnpm install
```

### 3. Run Development Servers
To spin up all Next.js clients, Express servers, and Python endpoints concurrently, execute:
```bash
pnpm dev
```
- **Web Client**: http://localhost:3000
- **Admin Panel**: http://localhost:3001
- **API Server**: http://localhost:5000 (GraphQL at `/graphql`)
- **AI Services (Python)**: http://localhost:8000
- **Mobile Scaffolder**: http://localhost:8080
- **Deployment Sandbox**: http://localhost:8090

---

## 🚀 How to Deploy for Free

Since this is a multi-tier SaaS platform, deploying it completely for free is easy using modern cloud integrations. Follow these steps:

### 1. Upload to GitHub
1. Create a new repository on your GitHub account.
2. Initialize git and push:
   ```bash
   git init
   git add .
   git commit -m "feat: initial forge-ai commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git branch -M main
   git push -u origin main
   ```

### 2. Deploy Next.js Web Client (`apps/web`) to **Vercel**
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** > **Project** and import your GitHub repo.
3. In the project settings, configure:
   - **Root Directory**: `apps/web`
   - **Framework Preset**: `Next.js`
   - **Environment Variables**:
     - Add `NEXT_PUBLIC_API_URL` = (Your Backend API Domain, e.g. `https://api.yourdomain.com`)
4. Click **Deploy**. Vercel will build and host your Web Client for free.

### 3. Deploy Backend API (`apps/api`) to **Railway** or **Render**
1. Log in to [Railway](https://railway.app) or [Render](https://render.com).
2. Link your GitHub repository.
3. Configure settings:
   - **Root Directory**: `apps/api`
   - **Start Command**: `pnpm start`
   - **Environment Variables**:
     - `DATABASE_URL`: Setup a free PostgreSQL instance on Supabase or Railway database tab, and paste the URL.
     - `JWT_ACCESS_SECRET`: Use a random string.
     - `JWT_REFRESH_SECRET`: Use a random string.
4. Railway/Render will automatically serve the REST + GraphQL + WebSocket backend with an active `https://` domain for free.

### 4. Deploy FastAPI Engine (`apps/ai-services`) to **Render** or **Railway**
1. Create a Web Service pointing to your GitHub repo.
2. Set the **Root Directory** to `apps/ai-services`.
3. Render will detect the Python environment. Set build and start command:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python main.py`
4. Deploy the service to get a public URL for the Python engine.

---

## 📂 Exporting generated code ZIP

To pack your project code workspace into a ready-to-upload ZIP file without node_modules weight, run the package script:
```powershell
powershell -File scripts/zip-project.ps1
```
This produces `forge-ai-project.zip` in the parent directory!
