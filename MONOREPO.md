# Manodhairya Samsthanam - Monorepo Architecture

This is a monorepo containing two main modules: **UI** and **Backend**.

## 📁 Project Structure

```
Manodhairya-Samsthanam/
├── ui/                          # Next.js frontend module
│   ├── app/                      # Next.js App Router
│   ├── components/               # Reusable React components
│   ├── lib/                      # Utility functions & clients
│   │   ├── supabase/            # Supabase clients
│   │   ├── validators.ts        # Zod schemas
│   │   ├── razorpay.ts          # Payment configuration
│   │   └── ...
│   ├── services/                # Business logic services
│   ├── hooks/                   # Custom React hooks
│   ├── public/                  # Static assets
│   ├── supabase/                # Database schema & seeds
│   ├── admin/                   # Admin resources (docs)
│   ├── types/                   # TypeScript type definitions
│   ├── package.json             # UI dependencies
│   ├── tsconfig.json            # TypeScript config
│   ├── next.config.ts           # Next.js config
│   ├── tailwind.config.ts       # Tailwind CSS config
│   └── postcss.config.mjs       # PostCSS config
│
├── backend/                      # Spring Boot backend module
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/            # Java source code
│   │   │   └── resources/       # Configuration files
│   │   └── test/
│   ├── pom.xml                  # Maven configuration
│   ├── Dockerfile               # Docker image definition
│   └── README.md                # Backend documentation
│
├── package.json                  # Workspace root (npm workspaces)
├── .env.example                 # Environment variables template
├── README.md                    # This file
└── AGENTS.md                    # Development guidelines
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Java 21 (for backend)
- Maven 3.8+
- Supabase account (for database)

### Setup

1. **Install dependencies**
   ```bash
   cd D:\practice\Manodhairya-Samsthanam
   npm install
   ```
   This installs dependencies for both UI and backend modules.

2. **Configure environment**
   ```bash
   # Copy and update the environment template
   cp .env.example .env
   ```
   Required variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RAZORPAY_KEY_ID` (for payments)
   - `RAZORPAY_KEY_SECRET`

### Development

#### Start UI (Next.js)
```bash
npm run dev
# or
npm run dev:ui
```
The app will serve at http://localhost:3000

#### Start Backend (Spring Boot)
```bash
npm run dev:backend
# or
npm run backend:run
```
Spring Boot runs on http://localhost:8080

#### Run Both (Parallel in IDE)
- Open one terminal: `npm run dev:ui`
- Open another terminal: `npm run dev:backend`

### Building

#### Build UI only
```bash
npm run build
```

#### Build Backend only
```bash
npm run build:backend
```

#### Build Both
```bash
npm run build:full
```

## 📦 Modules

### UI Module (`./ui/`)

**Type:** Next.js 15 (App Router)

**Key Features:**
- Server and Client components
- Tailwind CSS styling
- Form validation with Zod
- Supabase integration (real-time data)
- Razorpay payment processing
- Multi-language support (i18n)
- Rate limiting on API routes

**Scripts:**
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

**Main Technologies:**
- Next.js 15.3.3
- React 19
- TypeScript
- Tailwind CSS
- Supabase
- Zod (validation)
- React Hook Form
- Recharts

### Backend Module (`./backend/`)

**Type:** Spring Boot 3.3.5

**Key Features:**
- RESTful API endpoints (`/api/v1/*`)
- Spring Security
- JPA data persistence
- PostgreSQL + H2 (dev)
- Admin workflows

**Scripts:**
```bash
mvn -f backend/pom.xml spring-boot:run    # Start dev server
mvn -f backend/pom.xml clean package      # Build JAR
mvn -f backend/pom.xml test               # Run tests
```

**Main Technologies:**
- Spring Boot 3.3.5
- Spring Security
- JPA/Hibernate
- PostgreSQL
- Maven

## 🔧 Development Workflows

### Adding a New API Route

1. Create route file: `ui/app/api/[feature]/route.ts`
2. Follow pattern from existing routes
3. Use Zod validation from `ui/lib/validators.ts`
4. Implement rate limiting with `ui/lib/rate-limit.ts`

Example:
```typescript
// ui/app/api/my-endpoint/route.ts
import { NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';
import { mySchema } from '@/lib/validators';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'local';
  
  // Rate limit
  if (!rateLimit(`resource:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  // Validate
  const parsed = mySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  // Process
  return NextResponse.json({ ok: true });
}
```

### Adding a Zod Schema

Edit `ui/lib/validators.ts`:
```typescript
export const mySchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});
```

### Database Modifications

1. Edit `ui/supabase/schema.sql` (authoritative schema)
2. Test against Supabase dev instance
3. For production: apply migrations through Supabase dashboard

### Environment Variables

Keep in root `.env`:
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
SUPABASE_SERVICE_ROLE_KEY=xxxxx

# Payments
RAZORPAY_KEY_ID=xxxxx
RAZORPAY_KEY_SECRET=xxxxx
RAZORPAY_CURRENCY=INR

# Email (optional)
RESEND_API_KEY=xxxxx

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🐛 Debugging

### UI Issues
- Check browser console for errors
- Look at `npm run dev` terminal output
- Verify `.env` variables are loaded

### Backend Issues
- Check Spring Boot logs in terminal
- Visit H2 console: http://localhost:8080/h2-console
- Verify database credentials in `backend/src/main/resources/application.yml`

### Common Problems

**"Module not found"** in UI
- Rebuild: `npm run build`
- Clear cache: `rm -rf .next`

**Backend won't start**
- Check Java version: `java -version` (needs 21+)
- Clear Maven cache: `mvn clean`

**Supabase connection fails**
- Verify `SUPABASE_SERVICE_ROLE_KEY` is set (for admin writes)
- Check network connectivity
- Handler wraps writes in try/catch for local dev

## 📚 Key Documentation

- **Development Patterns:** See `AGENTS.md`
- **Backend Implementation:** See `backend/README.md`
- **Environment Setup:** See `.env.example`
- **Database Schema:** See `ui/supabase/schema.sql`

## 🚢 Deployment

### UI (Vercel)
```bash
npm run build
# Push to main branch on GitHub
# Vercel auto-deploys
```

### Backend (Any Java Host)
```bash
npm run build:backend
# Upload JAR to server
java -jar target/samsthanam-backend-1.0.0.jar
```

## 📝 License & Contributing

See project root for license information.

For development guidelines, see `AGENTS.md`.

---

**Questions?** Refer to `AGENTS.md` for developer workflows and task templates.

