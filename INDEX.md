# 📚 Documentation Index

Welcome! This document provides a guide to all available documentation in the Manodhairya Samsthanam monorepo.

## 📖 Quick Navigation

| Document | Purpose | For Whom |
|----------|---------|----------|
| [**GETTING_STARTED.md**](#getting_startedmd) | First-time setup and environment configuration | Everyone (start here!) |
| [**MONOREPO.md**](#monorepomd) | Project architecture and module overview | All developers |
| [**ARCHITECTURE.md**](#architecturemd) | Visual diagrams and system design | Architects, lead devs |
| [**AGENTS.md**](#agentsmd) | Development patterns and workflows | Active developers |
| [**backend/README.md**](#backendreadmemd) | Backend-specific documentation | Backend developers |
| [**This file** (INDEX.md)] | Documentation roadmap | Everyone |

---

## GETTING_STARTED.md

**👤 Who should read:** Everyone on their first day

**What it covers:**
- Prerequisites and installation
- Initial setup steps (env variables, dependencies)
- How to start the application
- How to access running services
- Common troubleshooting

**Quick links from this doc:**
- Port conflicts → Terminal commands to resolve
- Module not found → Cache clearing steps
- Database issues → Connection troubleshooting

**Time to read:** 10-15 minutes

---

## MONOREPO.md

**👤 Who should read:** All developers

**What it covers:**
- Project structure overview
- Module descriptions (UI and Backend)
- Development workflows (new routes, schemas, DB changes)
- Environment variables explained
- Debugging tips
- Deployment strategies

**Quick links from this doc:**
- Adding new API routes → Step-by-step example
- Database modifications → Schema update process
- Deployment → Production build instructions

**Time to read:** 15-20 minutes

---

## ARCHITECTURE.md

**👤 Who should read:** Architects, tech leads, those interested in system design

**What it covers:**
- High-level ASCII architecture diagrams
- Data flow visualization
- Development workflow diagram
- Complete folder tree
- API integration points
- Build & deploy pipeline
- Security layers

**Quick links from this doc:**
- System components → Visual boxes
- Frontend-Backend communication → API endpoints
- Security → Layered security model

**Time to read:** 10 minutes

---

## AGENTS.md

**👤 Who should read:** Active developers

**What it covers:**
- Key development patterns
- Validation patterns (Zod)
- Rate limiting implementation
- Supabase client usage
- Payment processing patterns
- API response shapes
- When and how to use each tool
- Agent task templates

**Quick links from this doc:**
- Implement payments → Files to modify
- Add protected admin API → Pattern example
- Seed Supabase → Data population

**Time to read:** 20 minutes

---

## backend/README.md

**👤 Who should read:** Backend developers

**What it covers:**
- Spring Boot specific setup
- Backend endpoints documentation
- Database configuration
- Testing information
- Deployment for backend
- Backend development patterns

**Time to read:** 15 minutes

---

## 🎯 Getting Help

### I'm new to this project
1. Read **GETTING_STARTED.md** (15 min)
2. Run the setup steps
3. Read **MONOREPO.md** (20 min)
4. Explore the codebase

### I need to add a feature
1. Read relevant section in **MONOREPO.md**
2. Check **AGENTS.md** for patterns
3. Follow the examples provided

### I need to understand the design
1. Read **ARCHITECTURE.md** (10 min)
2. Look at folder structure in **MONOREPO.md**

### I'm debugging an issue
1. Check **GETTING_STARTED.md** troubleshooting section
2. Review **MONOREPO.md** debugging tips
3. Check module-specific README

### I'm deploying to production
1. Review deployment sections in **MONOREPO.md**
2. Check **AGENTS.md** for production patterns
3. See **backend/README.md** for backend deployment

---

## 📚 File Organization Reference

```
Manodhairya-Samsthanam/
├── 📖 README.md ← Project overview (high-level)
├── 🚀 GETTING_STARTED.md ← START HERE (setup guide)
├── 📚 INDEX.md ← You are here (documentation map)
├── 🏗️ MONOREPO.md ← Architecture & workflows
├── 🎨 ARCHITECTURE.md ← Visual diagrams
├── 📋 AGENTS.md ← Development patterns
│
├── 📁 ui/
│   └── 📖 README.md (if present) ← UI-specific docs
│
└── 📁 backend/
    └── 📖 README.md ← Backend-specific docs
```

---

## 📊 Documentation Matrix

| Document | Setup | Architecture | Patterns | Troubleshooting | Deployment |
|----------|-------|--------------|----------|-----------------|------------|
| GETTING_STARTED.md | ✅✅✅ | ✅ | — | ✅✅ | — |
| MONOREPO.md | ✅ | ✅✅✅ | ✅✅ | ✅ | ✅ |
| ARCHITECTURE.md | — | ✅✅✅ | — | — | — |
| AGENTS.md | — | ✅ | ✅✅✅ | — | ✅ |
| backend/README.md | — | — | ✅ | ✅ | ✅ |

Legend: ✅ = Covered, ✅✅✅ = Extensively covered

---

## 🔄 Recommended Reading Order

### For Frontend Developers
1. GETTING_STARTED.md
2. MONOREPO.md (UI section)
3. AGENTS.md (Frontend patterns)
4. ARCHITECTURE.md

### For Backend Developers
1. GETTING_STARTED.md
2. backend/README.md
3. MONOREPO.md (Backend section)
4. AGENTS.md

### For DevOps/Deployment
1. MONOREPO.md (Deployment section)
2. ARCHITECTURE.md (Deployment diagram)
3. AGENTS.md (CI/CD patterns)
4. backend/README.md (Backend deployment)

### For Project Managers/Non-Technical
1. README.md (Project overview)
2. ARCHITECTURE.md (System design)
3. MONOREPO.md (Structure overview)

---

## 💡 Key Concepts Quick Reference

### Monorepo Structure
- **Root** (`./`) = Workspace configuration
- **UI** (`./ui/`) = Next.js frontend
- **Backend** (`./backend/`) = Spring Boot backend

### Running Services
- **UI**: `npm run dev:ui` → http://localhost:3000
- **Backend**: `npm run dev:backend` → http://localhost:8080
- **Both**: Two terminals with both commands above

### Building for Production
- **UI**: `npm run build` (outputs .next/)
- **Backend**: `npm run build:backend` (outputs JAR)
- **Both**: `npm run build:full`

### Key Environment Files
- `.env` = Your secrets (NEVER commit)
- `.env.example` = Template (safe to commit)
- See GETTING_STARTED.md for what each variable does

### Critical Technologies
- **Frontend**: Next.js, React, TypeScript, Tailwind
- **Backend**: Spring Boot, Maven, Java
- **Database**: Supabase (PostgreSQL)
- **Payments**: Razorpay

---

## 🆘 Still Need Help?

1. **Can't find an answer?** Check which document matches your question:
   - Setup issue → GETTING_STARTED.md
   - Architecture question → MONOREPO.md or ARCHITECTURE.md
   - Development pattern → AGENTS.md
   - Backend specific → backend/README.md

2. **Specific error or problem?** Check the troubleshooting section in GETTING_STARTED.md

3. **Want to contribute?** Read AGENTS.md for development patterns

---

## 📝 Document Maintenance

Last updated: June 17, 2026

These docs are living documents. As the project evolves:
- Update relevant sections
- Add new documents for new modules
- Keep examples current
- Update version numbers as needed

---

**Happy coding! 🎉**

Start with **GETTING_STARTED.md** if this is your first time setting up.

