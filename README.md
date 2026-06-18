# Manodhairya Samsthanam

Production-ready NGO management platform and public website for blind and visually impaired students.

## What’s included

- React + Vite UI with TypeScript
- Tailwind CSS-based responsive UI
- Accessibility-first design with keyboard support, skip links, focus states, contrast mode, and screen-reader-friendly semantics
- Spring Boot backend packaged as the executable JAR
- Auto-starting bot module wired into the backend application context
- Supabase-ready data model and migration scripts
- Razorpay donation flow scaffolding
- Public website pages for Home, About, Events, Activity, Gallery, Volunteer, Donate, Sponsor, Stories, Health, and Contact
- Admin dashboard for volunteers, donations, campaigns, events, gallery, and settings
- SEO support with metadata, sitemap, robots, and Open Graph assets
- SQL schema and seed scripts for Supabase
- PWA manifest and localization scaffolding

## Project structure

```text
ui/
bot/
backend/
pom.xml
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
mvn clean package
```

The root Maven build installs the frontend toolchain, builds the Vite UI, copies the output into Spring Boot static resources, and packages the executable backend JAR.

## Build and deploy

```bash
mvn clean package
java -jar backend/target/samsthanam-backend-1.0.0.jar
```

### Single deployable Spring Boot option

The executable JAR is now produced from the Maven root build.

Recommended flow:

```bash
mvn clean package
java -jar backend/target/samsthanam-backend-1.0.0.jar
```

This starts the Spring Boot backend, auto-starts the bot bean, and serves the built React UI from the embedded server.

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

### `POST /api/v1/contact`
Saves a contact inquiry and sends a confirmation email.

### `POST /api/v1/volunteers`
Creates a volunteer application, stores it in Supabase, and returns the WhatsApp invite link.

### `POST /api/v1/donations`
Creates a donation record and returns a Razorpay checkout payload.

### `POST /api/v1/events/register`
Registers a user for an event and sends a confirmation email.

### `POST /api/v1/admin/notify`
Sends an admin notification email.

### `POST /api/v1/payments/webhook`
Verifies Razorpay webhook signatures and updates donation status.

### `GET /api/v1/health`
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
