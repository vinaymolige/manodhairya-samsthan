# Manodhairya Samsthanam

Production-ready NGO management platform and public website for blind and visually impaired students.

## What’s included

- Next.js 15 App Router + TypeScript
- Tailwind CSS-based responsive UI
- Accessibility-first design with keyboard support, skip links, focus states, contrast mode, and screen-reader-friendly semantics
- Spring Boot backend scaffold for single-deployable packaging
- Supabase-ready data model and migration scripts
- Razorpay donation flow scaffolding
- Public website pages for Home, About, Events, Activity, Gallery, Volunteer, Donate, Sponsor, Stories, Health, and Contact
- Admin dashboard for volunteers, donations, campaigns, events, gallery, and settings
- SEO support with metadata, sitemap, robots, and Open Graph assets
- SQL schema and seed scripts for Supabase
- PWA manifest and localization scaffolding

## Project structure

```text
app/
components/
hooks/
lib/
services/
store/
supabase/
types/
admin/
public/
```

## Key routes

- `/` Home
- `/about` About
- `/events` Events listing
- `/events/[slug]` Event details + registration
- `/activity` Activity feed
- `/gallery` Gallery
- `/volunteer` Volunteer registration
- `/donate` Donation checkout flow
- `/sponsor` Sponsor-a-student
- `/stories` Student stories
- `/health` Health support
- `/contact` Contact form
- `/auth/login` Authentication entry point
- `/admin` Dashboard overview
- `/admin/volunteers`
- `/admin/donations`
- `/admin/events`
- `/admin/campaigns`
- `/admin/gallery`
- `/admin/settings`

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in values.
3. Run the SQL in `supabase/schema.sql`.
4. Optionally load `supabase/seed.sql` for starter content.
5. Configure Auth providers:
   - Email/password
   - Google OAuth
6. Add storage buckets for media and documents.

## Environment variables

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWT_SECRET=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_WHATSAPP_INVITE=
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=
NEXT_PUBLIC_DEFAULT_LOCALE=
```

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and deploy

```bash
npm run build
npm start
```

### Single deployable Spring Boot option

This repo now includes a `backend/` Spring Boot application intended to own the APIs and serve the packaged frontend in one JAR.

Recommended flow:

```bash
npm install
npm run build:full
```

Then package and run the backend:

```bash
mvn -f backend/pom.xml spring-boot:run
```

For production, build the JAR and deploy the generated artifact from `backend/target/`.

Deploy to Vercel only if you want the frontend alone; the Spring Boot path is the single-deployable option.

## Database schema

The Supabase schema includes the requested tables:

- `users`
- `volunteers`
- `donations`
- `recurring_donations`
- `campaigns`
- `events`
- `event_registrations`
- `gallery`
- `testimonials`
- `student_stories`
- `sponsorships`
- `health_support`
- `notifications`
- `certificates`
- `contact_messages`
- `admins`

Row level security is enabled and deny-by-default policies are defined in `supabase/schema.sql`.

## API documentation

### `POST /api/contact`
Saves a contact inquiry and sends a confirmation email.

### `POST /api/volunteers`
Creates a volunteer application, stores it in Supabase, and returns the WhatsApp invite link.

### `POST /api/donations`
Creates a donation record and returns a Razorpay checkout payload.

### `POST /api/events/register`
Registers a user for an event and sends a confirmation email.

### `POST /api/admin/notify`
Sends an admin notification email.

### `POST /api/payments/webhook`
Verifies Razorpay webhook signatures and updates donation status.

### `GET /api/health`
Simple backend health check for the Spring Boot service.

## Accessibility notes

This platform includes:

- Semantic landmarks and heading structure
- Keyboard navigable controls
- Skip link to main content
- Visible focus indicators
- High contrast toggle
- Large text support
- Screen-reader friendly forms
- Voice helper via browser speech synthesis
- Reduced motion support

## Component documentation

Shared UI and flows live in:

- `components/ui.tsx` – base primitives
- `components/site-shell.tsx` – public and admin layout shell
- `components/marketing.tsx` – homepage and content sections
- `components/forms.tsx` – accessible forms
- `components/activity-feed.tsx` – searchable feed
- `components/accessibility-toolbar.tsx` – accessibility controls
- `components/language-toggle.tsx` – locale switching UI

## Notes

- Supabase auth and role-based protection are wired through server helpers and the admin layout.
- Payment and email integrations are structured for production credentials, with graceful fallback during local development.
- Media uploads and rich CMS workflows can be connected to Supabase Storage and admin CRUD endpoints.

## Next steps

1. Install dependencies.
2. Add real Supabase credentials.
3. Configure Razorpay and email provider keys.
4. Run the SQL migrations.
5. Deploy to Vercel.
