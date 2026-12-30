# Sukhibhava Hospital — Client Presentation Demo

A modern, mobile-first super specialty healthcare website built with **React, Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Replacing Demo Content Before Launch

1. **Hospital Details, Specialties, Doctors, Facilities & Testimonials**
   - Edit `src/data/hospitalData.js` (single centralized configuration file).
   - Replace placeholder phone numbers, email, street address, map pin, bed/doctor counts, sample doctor profiles, and sample testimonials with verified hospital data.
2. **Official Logo**
   - Update `src/components/ui/HospitalLogo.jsx` to render your official high-resolution PNG/SVG logo asset.
3. **Photography**
   - Replace illustrative images inside `public/images/` with verified campus, facility, and doctor photographs.
4. **Backend Integration (Node.js / Express / MongoDB)**
   - Set `VITE_API_BASE_URL` in `.env` and connect `src/utils/apiClient.js` to your live `/api/appointments` and `/api/contact` endpoints.
   - Until configured, all forms run safely in local **Demo Mode** and never transmit patient data externally.
