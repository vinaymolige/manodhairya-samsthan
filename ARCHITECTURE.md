# Architecture Diagram - Manodhairya Samsthanam

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Manodhairya Samsthanam                   │
│                     (Monorepo Root)                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │  📱 UI Module (./ui)                              │   │
│  │  Next.js 15 + React 19 + TypeScript              │   │
│  ├────────────────────────────────────────────────────┤   │
│  │                                                    │   │
│  │  ┌──────────────┐  ┌──────────────────────────┐  │   │
│  │  │  /app        │  │  Client Components       │  │   │
│  │  │  (Routes)    │  │  - Pages                 │  │   │
│  │  │  - Pages     │  │  - Forms                 │  │   │
│  │  │  - API       │  │  - Modals                │  │   │
│  │  │    Routes    │  │                          │  │   │
│  │  └──────────────┘  └──────────────────────────┘  │   │
│  │                                                    │   │
│  │  ┌──────────────────────────────────────────┐    │   │
│  │  │  /lib (Utilities & Clients)             │    │   │
│  │  │  - supabase/  (DB clients)              │    │   │
│  │  │  - validators.ts (Zod schemas)          │    │   │
│  │  │  - razorpay.ts (Payment config)         │    │   │
│  │  │  - rate-limit.ts (Request throttling)  │    │   │
│  │  │  - email.ts, auth.ts, etc.             │    │   │
│  │  └──────────────────────────────────────────┘    │   │
│  │                                                    │   │
│  │  ┌──────────────────────────────────────────┐    │   │
│  │  │  /services (Business Logic)              │    │   │
│  │  │  - notification-service.ts               │    │   │
│  │  │  - Custom business operations            │    │   │
│  │  └──────────────────────────────────────────┘    │   │
│  │                                                    │   │
│  │  Other: /components, /hooks, /store, /admin     │   │
│  │                                                    │   │
│  │  📦 Dependencies: React, Zod, Tailwind,          │   │
│  │     Supabase, RazorPay, React Hook Form         │   │
│  └────────────────────────────────────────────────────┘   │
│                           ↓ HTTP                           │
│                    (http://localhost:3000)                 │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │  🔧 Backend Module (./backend)                    │   │
│  │  Spring Boot 3.3.5 + Java 21                     │   │
│  ├────────────────────────────────────────────────────┤   │
│  │                                                    │   │
│  │  ┌──────────────┐  ┌──────────────────────────┐  │   │
│  │  │  /api        │  │  Controllers             │  │   │
│  │  │  v1 REST     │  │  - Admin workflows       │  │   │
│  │  │  Endpoints   │  │  - Data management       │  │   │
│  │  └──────────────┘  └──────────────────────────┘  │   │
│  │                                                    │   │
│  │  ┌──────────────────────────────────────────┐    │   │
│  │  │  Data Layer                              │    │   │
│  │  │  - Spring Security                       │    │   │
│  │  │  - JPA/Hibernate                         │    │   │
│  │  │  - PostgreSQL + H2 (dev)                │    │   │
│  │  └──────────────────────────────────────────┘    │   │
│  │                                                    │   │
│  │  📦 Dependencies: Spring Boot, Spring            │   │
│  │     Security, JPA, Maven                         │   │
│  └────────────────────────────────────────────────────┘   │
│                           ↓ REST                           │
│                   (http://localhost:8080)                  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ☁️  External Services (via environment variables)         │
│  ├─ Supabase (Database & Auth)                           │
│  ├─ Razorpay (Payments)                                  │
│  ├─ Resend (Email - optional)                            │
│  └─ Google Maps (Embeddings - optional)                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

```
User Browser
    ↓
Next.js Frontend (UI)
    ├─ Renders React Components
    ├─ Validates with Zod schemas
    ├─ Rate-limits API calls
    └─ Communicates via:
       ├─ REST API (Backend /api/v1/*)
       └─ Supabase (Real-time DB)
         ↓
Backend / External Services
    ├─ Spring Boot REST API
    ├─ Database (PostgreSQL)
    ├─ Auth & Authorization
    └─ Payment Processing (Razorpay)
```

## 🔄 Development Workflow

```
Developer
    ↓
Edit Code
    ├─ UI: ui/app/, ui/components/, ui/lib/
    └─ Backend: backend/src/main/java/
    ↓
Hot Reload / Restart
    ├─ UI: Automatic (Next.js dev server)
    └─ Backend: Manual restart / Spring Dev Tools
    ↓
Test
    ├─ Browser: http://localhost:3000
    └─ API: http://localhost:8080
    ↓
Commit & Push
    ↓
CI/CD Pipeline
    ├─ Build UI
    ├─ Build Backend
    ├─ Tests
    └─ Deploy
```

## 📂 Folder Tree

```
Manodhairya-Samsthanam/
│
├── 📦 package.json (Workspace root)
├── 🌍 .env & .env.example (Environment config)
├── 📖 README.md (Project overview)
├── 🚀 GETTING_STARTED.md (Setup guide)
├── 🏗️ MONOREPO.md (Architecture guide)
├── 📋 AGENTS.md (Development patterns)
│
├── 📁 ui/ (Next.js Frontend)
│   ├── 📄 package.json (UI dependencies)
│   ├── ⚙️ tsconfig.json
│   ├── ⚙️ next.config.ts
│   ├── 🎨 tailwind.config.ts
│   ├── 📱 app/ (App Router)
│   │   ├── page.tsx (Home page)
│   │   ├── layout.tsx (Root layout)
│   │   ├── api/ (API Routes)
│   │   │   ├── donations/
│   │   │   ├── payments/
│   │   │   └── ...
│   │   ├── admin/ (Admin pages)
│   │   └── [feature]/ (Feature pages)
│   ├── ⚛️ components/ (React components)
│   ├── 🛠️ lib/ (Utilities)
│   │   ├── supabase/ (DB clients)
│   │   ├── validators.ts
│   │   ├── razorpay.ts
│   │   └── ...
│   ├── 🎣 hooks/ (Custom hooks)
│   ├── 💾 store/ (State management)
│   ├── 🔔 services/ (Business logic)
│   ├── 📊 supabase/ (Database schema)
│   ├── 🖼️ public/ (Static assets)
│   └── 📚 admin/ (Documentation)
│
└── 📁 backend/ (Spring Boot)
    ├── 📄 pom.xml (Maven config)
    ├── 📦 Dockerfile
    ├── 📖 README.md (Backend docs)
    └── src/
        ├── main/
        │   ├── java/
        │   │   └── com/manodhairya/samsthanam/
        │   │       ├── ApiController.java
        │   │       └── ...
        │   └── resources/
        │       ├── application.yml
        │       └── schema.sql
        └── test/
            └── java/
```

## 🔌 API Integration Points

### Frontend → Backend Communication
```
POST /api/donations              ← Submit donation
GET /api/events                  ← Fetch events
POST /api/payments/webhook       ← Payment notifications
GET /api/admin/dashboard         ← Admin analytics
```

### Frontend → Supabase Direct
```
SELECT * FROM donations          ← Real-time donations
INSERT INTO volunteers           ← Register volunteer
UPDATE user_profiles             ← Update profile
```

## 🚀 Build & Deploy Pipeline

```
Code Commit
    ↓
CI Pipeline
    ├─ UI: npm run build
    ├─ Backend: mvn clean package
    └─ Tests: npm run lint
    ↓
Artifacts
    ├─ UI: Next.js static/server output
    └─ Backend: JAR file (samsthanam-backend-1.0.0.jar)
    ↓
Deployment
    ├─ UI → Vercel (Recommended)
    ├─ Backend → Cloud Run, App Engine, or VM
    └─ Database → Supabase (Managed)
```

## 🔐 Security Layers

```
1. Frontend Validation (Zod schemas)
   ↓
2. Rate Limiting (lib/rate-limit.ts)
   ↓
3. Backend Validation (Spring)
   ↓
4. Database Authorization (Supabase RLS)
   ↓
5. SSL/TLS Encryption (HTTPS)
   ↓
6. Environment Variables (Secrets)
```

---

For detailed information, see:
- 📖 **GETTING_STARTED.md** - Setup guide
- 🏗️ **MONOREPO.md** - Architecture details
- 📋 **AGENTS.md** - Development patterns

