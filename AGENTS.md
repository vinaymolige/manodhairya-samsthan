# AGENTS: How to be productive in this repository

Short checklist
- Start frontend: `npm run dev` (root) — app serves at http://localhost:3000 by default.
- Start Java backend when needed: `npm run backend:run` (Spring Boot on :8080) or `mvn -f backend/pom.xml spring-boot:run`.
- Create a `.env` (or use the provided `.env.example`) with required keys for Supabase, Razorpay, and optional services.

Why this repo is structured this way (big picture)
- Frontend: Next.js (App Router) under `app/` using server + client components. Lightweight serverless API routes live in `app/api/**/route.ts` and handle validations, payments, and light persistence.
- Backend: Optional Spring Boot service in `backend/` exposes `/api/v1/*` endpoints (see `backend/src/main/java/com/manodhairya/samsthanam/ApiController.java`) used mainly for admin workflows and as an alternate persistence surface.
- Data: Supabase is the canonical datastore; schema and RLS live in `supabase/schema.sql`. The frontend often writes directly to Supabase (admin client for privileged writes) and reads via anon client.

Key patterns and concrete examples
- Validation: use Zod schemas in `lib/validators.ts`. All routes use `schema.safeParse(body)` and return 400 on parse failure — e.g. `app/api/donations/route.ts`.
- Rate limiting: `lib/rate-limit.ts` is a simple in-memory counter. Routes call `rateLimit(`resource:${ip||'local'}`, limit, windowMs)` and early-return 429.
- Supabase clients: `lib/supabase/server.ts` (SSR), `lib/supabase/client.ts` (browser), `lib/supabase/admin.ts` (service role). Admin client throws if `SUPABASE_SERVICE_ROLE_KEY` is missing — many handlers wrap admin writes in try/catch.
- Payments: `lib/razorpay.ts` centralizes config and order payloads. `app/api/donations/route.ts` returns `paymentProvider: 'razorpay' | 'mock'` depending on env.
- Emails/notifications: `lib/email.ts` and `services/notification-service.ts` early-exit when credentials are not present (safe for local dev).

Developer workflows & commands
- Run frontend dev: `npm run dev`
- Run backend dev: `npm run backend:run`
- Build frontend: `npm run build`
- Build backend: `npm run build:backend`
- Full build: `npm run build:full`
- Lint: `npm run lint`

Important environment variables (use `.env.example` as a starting point)
- Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (admin-only)
- Payments: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_CURRENCY`
- Email: `RESEND_API_KEY` (optional — when absent email functions return skipped)
- Admin misc: `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_WHATSAPP_INVITE`
- App/runtime: `NEXT_PUBLIC_SITE_URL`, `SUPABASE_JWT_SECRET`, `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`, `NEXT_PUBLIC_DEFAULT_LOCALE`

`.env.example` already exists at the repo root; use it as the source of truth for local env setup.

Agent conventions (project-specific)
- Prefer Zod schemas in `lib/validators.ts` and call `safeParse` in route handlers; return `NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })` on failure.
- Use `lib/supabase/admin.ts` for privileged writes; wrap calls in try/catch for local dev resilience (see `app/api/donations/route.ts`).
- Rate-limit keys follow `resource:${ipOrLocal}` naming; windows are short (typically 60_000 ms) for UI flows.
- Feature toggles rely on presence of env vars — code often switches to safe `mock` behavior when secrets are missing.
- API responses follow a simple shape: `{ ok: true }` or `{ error: ... }` and use `NextResponse.json(...)` in server routes.

Where to look first (fast onboarding tasks)
- Add a new API route: copy `app/api/donations/route.ts` pattern (validation → rateLimit → optional supabase write → business logic → NextResponse).
- Add a new Zod schema: `lib/validators.ts` and import it in your route.
- Privileged DB work: use `lib/supabase/admin.ts` and ensure `SUPABASE_SERVICE_ROLE_KEY` is present in CI/secret store.
- Update DB model/policy: edit `supabase/schema.sql` (authoritative source for table types & RLS).

Agent task templates (pick one and run)
- Implement payments end-to-end
  - Files: `lib/razorpay.ts`, `app/api/payments/webhook/route.ts`, `app/api/donations/route.ts`
  - Env: set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
  - Test: POST to `/api/donations` and verify `paymentProvider: 'razorpay'` and webhook parsing.
- Add a protected admin API
  - Files: `app/api/admin/...` route + use `lib/supabase/admin.ts` for writes
  - Follow rateLimit and Zod patterns; return `{ ok: true }` shapes.
- Seed Supabase locally
  - Use `supabase/schema.sql` as the migration; run against a Supabase dev instance or adapt H2-export for local testing.

Quick debugging tips
- If Supabase writes fail: check `SUPABASE_SERVICE_ROLE_KEY`; many handlers catch and continue for local dev.
- Java backend: `npm run backend:run` shows Spring logs; H2 console is enabled (`application.yml`) for quick DB inspection.
- Rate-limits: simulate requests without `x-forwarded-for` to hit the `local` bucket.

Main files to read
- `app/`, `app/api/**/route.ts`, `lib/validators.ts`, `lib/supabase/*`, `lib/razorpay.ts`, `backend/src/main/java/**/ApiController.java`, `supabase/schema.sql`

If you'd like, I can now:
- Help populate `.env.local` from `.env.example` for your dev environment, or
- Produce role-specific agent checklists (payments, admin UI, seeding).


