# 🚀 Getting Started - Manodhairya Samsthanam

Welcome to the **Manodhairya Samsthanam** monorepo! This guide will help you set up your development environment quickly.

## 📋 Prerequisites

Before you start, ensure you have:

- **Node.js** 18+ ([Download](https://nodejs.org))
- **npm** 8+ (comes with Node.js)
- **Java 21** ([Download](https://www.oracle.com/java/technologies/javase/jdk21-archive-downloads.html))
- **Maven** 3.8+ ([Setup Guide](https://maven.apache.org/install.html))
- **Git**
- **Code Editor** (VS Code, WebStorm, etc.)

### Verify Installations

```bash
# Check Node.js
node --version          # Should be v18+

# Check npm
npm --version           # Should be 8+

# Check Java
java -version          # Should be 21

# Check Maven
mvn --version          # Should be 3.8+
```

## 🔧 Initial Setup (First Time)

### 1. Clone & Navigate to Project

```bash
cd D:\practice\Manodhairya-Samsthanam
```

### 2. Build Everything from the Maven Root

```bash
mvn clean package
```

This single command will:
- build the React/Vite UI in `./ui/`
- install any required frontend tooling through Maven
- build the Spring Boot backend in `./backend/`
- copy the UI build into Spring Boot static resources
- produce the executable JAR in `backend/target/`

### 3. Create Environment Variables

```bash
# Copy the template
cp .env.example .env
```

Then open `.env` and fill in your credentials:

```env
# Required: Supabase Setup
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Required: Razorpay (Payments)
RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-key-secret
RAZORPAY_CURRENCY=INR

# Optional: Email Service
RESEND_API_KEY=your-resend-key

# Optional: Admin
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
```

> **Getting API Keys?**
> - Supabase: https://supabase.com → New Project
> - Razorpay: https://razorpay.com → Settings → API Keys
> - Resend: https://resend.com (optional, for emails)

## 🏃 Running the Project

### Option 1: Build and Run the Single Executable JAR

```bash
mvn clean package
java -jar backend/target/samsthanam-backend-1.0.0.jar
```

### Option 2: Run Modules Separately for Development

**UI (Vite)**
```bash
cd ui
npm run dev
```

**Backend + Bot**
```bash
mvn -f backend/pom.xml spring-boot:run
```

## 🌍 Access the Application

Once running:

| Component | URL | Purpose |
|-----------|-----|---------|
| Frontend | http://localhost:3000 | User interface |
| Backend API | http://localhost:8080/api/v1 | API endpoints |
| Swagger Docs | http://localhost:8080/swagger-ui (if enabled) | API documentation |
| H2 Database | http://localhost:8080/h2-console | Local DB viewer |

## 📁 Project Structure Reminder

```
Manodhairya-Samsthanam/
├── pom.xml               ← Maven parent project
├── ui/                   ← React/Vite Frontend
│   ├── app/              (existing shared page modules)
│   ├── components/       (reusable React components)
│   ├── lib/              (utilities and clients)
│   └── package.json
├── bot/                  ← Auto-starting Spring bean module
├── backend/              ← Spring Boot Backend / executable JAR
│   ├── src/
│   └── pom.xml
├── .env                  (your config - NEVER commit)
└── .env.example          (template - safe to commit)
```

## ✅ Verify Setup is Working

### Check UI Build
```bash
cd ui
npm run build
# Should complete without errors
```

### Check Backend Build
```bash
mvn clean package
# Should complete with "BUILD SUCCESS"
```

### Check Database Connection
With backend running, visit: http://localhost:8080/actuator/health
```json
{ "status": "UP" }
```

## 🔧 Useful Commands

### Development

```bash
# Start just UI
cd ui
npm run dev

# Start just Backend
mvn -f backend/pom.xml spring-boot:run

# Lint code
cd ui
npm run lint
```

### Building

```bash
# Build everything
mvn clean package

# Build just the UI
cd ui
npm run build

# Build just the backend JAR
mvn -f backend/pom.xml clean package
```

### Database

```bash
# Seed database (from ui folder)
cd ui
psql -f supabase/seed.sql    # (requires PostgreSQL client)
```

## 🐛 Troubleshooting

### Port Already in Use

**UI (3000) already in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

**Backend (8080) already in use:**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8080
kill -9 <PID>
```

### Dependencies Not Installing

```bash
# Reinstall the UI dependencies
cd ui
npm install

# If Maven downloads are corrupted
cd ..
mvn -U clean package
```

### Backend Won't Start

```bash
# Check Java version (needs 21+)
java -version

# Clear Maven cache
mvn clean

# Try building first
mvn -f backend/pom.xml package

# Then run
mvn -f backend/pom.xml spring-boot:run
```

### Database Connection Issues

1. Verify `.env` has correct Supabase credentials
2. Check network connectivity to Supabase
3. For local development without Supabase, update env with mock values
4. Check `backend/src/main/resources/application.yml` for DB config

### Module Not Found Errors

```bash
# UI: Clear Vite build output
cd ui
rm -rf dist
npm run build

# Backend: Rebuild Maven
mvn clean package
```

## 📚 Next Steps

After setup completes:

1. **Read MONOREPO.md** - Understand the project architecture
2. **Read AGENTS.md** - Learn development patterns and workflows
3. **Explore the UI** - http://localhost:3000
4. **Check API** - http://localhost:8080/api/v1/health
5. **Make your first change** - Try modifying a component in `ui/app/`

## 🤝 Need Help?

- **Architecture Questions** → See `MONOREPO.md`
- **Development Patterns** → See `AGENTS.md`
- **Backend Details** → See `backend/README.md`
- **Database Schema** → See `ui/supabase/schema.sql`

---

**Happy coding! 🎉**

Questions? Open an issue or refer to the comprehensive documentation files.

