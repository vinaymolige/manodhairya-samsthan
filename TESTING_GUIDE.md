# Testing & Quick Reference Guide

## Build Status ✅
- **Frontend**: Builds successfully with Vite
- **Backend**: Compiles successfully with Maven
- **All modified files**: Zero TypeScript/Java errors

---

## Quick Start Commands

### Development
```bash
# Terminal 1 - Frontend dev server
cd ui
npm install
npm run dev
# Runs on http://localhost:3000

# Terminal 2 - Backend (optional)
npm run backend:run
# Runs on http://localhost:8080
```

### Production Build
```bash
# Frontend production build
npm run build

# Backend JAR
npm run build:backend

# Full production build
npm run build:full
```

---

## Testing the Changes

### 1. Homepage Verification
**URL**: http://localhost:3000/
- ✅ Hero section shows: "...to learn, grow, and achieve government jobs"
- ✅ Quick facts show: "30+ residents supported", "Registered NGO (394/2022)", "7 government job placements"
- ✅ "Donate now" button is MISSING from hero
- ✅ Only "Become a volunteer" and "Learn more" buttons visible
- ✅ Trust strip shows: "Secure & Transparent", "Community-Driven", "Government Recognized", "Impact-Focused"

### 2. Navigation Menu
**URL**: http://localhost:3000/ (check header)
- ✅ "Donate" link is REMOVED
- ✅ Present: Home, About, Events, Activity, Gallery, Volunteer, Stories, Health, Contact

### 3. About Page
**URL**: http://localhost:3000/about
- ✅ Displays "Empowering Visually Impaired Individuals"
- ✅ Organization info: "Established on March 15, 2022" + "Registration No. 394/2022"
- ✅ Contact card shows: Founder (Chandu Saayi), Phone (6301973824), Email, Address
- ✅ Leadership section: 6 team members
- ✅ Achievements: 7 success stories (Mandati Nagireddy, G. Srilatha, etc.)
- ✅ Ongoing Projects: 7 projects listed
- ✅ Future Aims: 5 goals displayed
- ✅ Certifications: 6 regulatory credentials

### 4. Donation Page (Muted)
**URL**: http://localhost:3000/donate
- ✅ Title: "Donation system currently disabled"
- ✅ Shows alternative ways to support:
  - Email contact
  - Volunteer opportunities
  - Direct phone call
- ✅ CTA buttons: "Become a Volunteer", "Contact Us"

### 5. Sponsor Page (Muted)
**URL**: http://localhost:3000/sponsor
- ✅ Title: "Ways to help visually impaired students achieve their dreams"
- ✅ Shows "Sponsorship system is currently being set up"
- ✅ Support areas displayed (Education, Accommodation, Healthcare, etc.)
- ✅ "How to Contribute" section with alternatives
- ✅ CTA buttons: "Become a Volunteer", "Contact Us"

### 6. Backend API Testing

#### Test Donations Endpoint (Should be disabled)
```bash
curl -X POST http://localhost:8080/api/v1/donations \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "donorName": "Test User",
    "phone": "1234567890",
    "amount": 1000,
    "type": "onetime",
    "campaignSlug": "test",
    "anonymous": false
  }'
```
**Expected Response**: 
```json
{
  "status": 503,
  "message": "Donation system is currently disabled. Please contact us directly for support."
}
```

#### Test Payment Webhook (Should be disabled)
```bash
curl -X POST http://localhost:8080/api/v1/payments/webhook \
  -H "Content-Type: application/json" \
  -H "x-razorpay-signature: test-signature" \
  -d '{
    "donation_id": "12345"
  }'
```
**Expected Response**: 
```json
{
  "status": 503,
  "message": "Payment system is currently disabled"
}
```

#### Test Contact Endpoint (Should work)
```bash
curl -X POST http://localhost:8080/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "subject": "Test",
    "message": "Test message"
  }'
```
**Expected Response**: 
```json
{
  "message": "contact_saved"
}
```

#### Test Volunteer Endpoint (Should work)
```bash
curl -X POST http://localhost:8080/api/v1/volunteers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "age": 25,
    "phone": "1234567890",
    "email": "test@example.com",
    "skills": "Teaching",
    "availability": "Weekends",
    "city": "Hyderabad",
    "interests": "Education",
    "emergencyContact": "9876543210",
    "category": "Teaching"
  }'
```
**Expected Response**: 
```json
{
  "message": "volunteer_saved",
  "whatsappInvite": "[WhatsApp URL]",
  "volunteerId": [ID]
}
```

---

## Key Code Changes

### Frontend Data (`ui/lib/data.ts`)
```typescript
// Organization Info
export const organizationInfo = {
  name: "Manodhairya Samsthan",
  registrationNo: "394/2022",
  foundedDate: "March 15, 2022",
  // ... full details
}

// Achievements
export const achievements = [
  { name: "Mandati Nagireddy", achievement: "..." },
  // 7 total
]

// Future Goals
export const futureAims = [
  "Help 100 visually challenged students crack central and state government jobs",
  // 5 total
]
```

### Backend API (`ApiController.java`)
```java
// Donations endpoint disabled
@PostMapping("/donations")
public ResponseEntity<ApiMessageResponse> donations(...) {
  return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
    .body(new ApiMessageResponse("Donation system is currently disabled..."));
}

// Payment webhook disabled
@PostMapping("/payments/webhook")
public ResponseEntity<ApiMessageResponse> paymentsWebhook(...) {
  return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
    .body(new ApiMessageResponse("Payment system is currently disabled"));
}
```

---

## Troubleshooting

### Frontend not showing new content?
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild: `npm run build`
- Restart dev server: `npm run dev`

### Backend still accepting donations?
- Verify changes in `ApiController.java` line 69-74
- Rebuild: `mvn clean compile`
- Restart Spring Boot

### Navigation shows "Donate" link?
- Check `ui/lib/data.ts` line 4-14 (navItems array)
- Verify "Donate" is removed from the list
- Rebuild and clear cache

---

## Environment Variables (if needed)

For local development, these are optional (system falls back to mock behavior):
```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key
```

---

## Next Steps When Ready

### To Re-enable Donations
1. Uncomment original `@PostMapping("/donations")` logic in `ApiController.java`
2. Uncomment original donation form in `ui/app/donate/page.tsx`
3. Add Razorpay credentials to `.env`
4. Test with sample donation

### To Customize Organization Info
- Edit `ui/lib/data.ts` to update:
  - `organizationInfo` object
  - `achievements` array
  - `testimonials` array
  - `ongoingProjects` array
  - `futureAims` array
  - Contact details in `ui/app/about/page.tsx`

---

## Support Contacts (from Content)
- **Founder**: Chandu Saayi
- **Phone**: +91 6301973824 or +91 7730820237
- **Email**: Manodhairyasamsthan@gmail.com
- **Address**: Plot no 962, Survey number 80/55, kurmalguda, ward no: 10, Balapur, Rangareddy, Hyderabad

---

**Last Updated**: June 17, 2026
**Status**: ✅ All changes implemented and verified

