# Perfect Build Well — MERN Real Estate Platform

Full-stack real estate website for **Perfect Buildwell**, built on the MongoDB / Express / React / Node (MERN) stack, matching the provided design (homepage + property detail with Brochure and Floor Plan tabs). The 3D Model tab is wired up end-to-end but shown as "Coming Soon" on the frontend, per the agreed first-pass scope — the backend already supports turning it "Live" per property whenever you're ready.

## What's included

- **Public website**: homepage, property listing with filters, property detail page (Brochure + Floor Plan tabs), About/Services/Projects/Contact pages, lead capture forms.
- **Admin panel** at `/admin` (protected routes inside the same React app, JWT-secured on the backend): full CRUD control over every property field — pricing, specs, media, floor plan configurations + room dimensions, advisor info, and SEO fields — plus a leads inbox and dashboard stats.
- **SEO**: per-page meta tags + Open Graph/Twitter cards (`react-helmet-async`), per-property SEO overrides settable from the admin panel (meta title/description/keywords/canonical/noindex), JSON-LD structured data on property pages, a live `/sitemap.xml` and `/robots.txt` generated directly from the database (new properties appear in the sitemap the moment they're published — no rebuild needed).
- **Auth**: JWT-based admin login, bcrypt password hashing, rate-limited login endpoint, role field (`superadmin` / `editor`) for future permission tiers.
- **Image/PDF uploads**: Cloudinary-backed (cover image, gallery, floor plan images, brochure PDF).

## Project structure

```
pbw/
  server/   → Express + MongoDB API
  client/   → React (Vite) frontend + admin panel
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB Atlas connection string (create a free cluster at mongodb.com/atlas if needed)
- `JWT_SECRET` — any long random string
- `CLOUDINARY_*` — create a free Cloudinary account at cloudinary.com for image/PDF hosting
- `SITE_URL` / `CLIENT_URL` — set to your real domain when deploying

Seed your first admin account and a sample property:

```bash
npm run seed
```

This creates an admin login:
- **Email:** admin@perfectbuildwell.com
- **Password:** ChangeMe@123

⚠️ Log in and change this password immediately (Admin → top-right → change password endpoint is wired up at `PUT /api/auth/change-password`; you can also create a small settings UI for it later, or just call it via Postman for now).

Run the server:

```bash
npm run dev      # development (auto-reload)
npm start        # production
```

API runs on `http://localhost:5000` by default.

## 2. Frontend setup

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Site runs on `http://localhost:5173`. The Vite dev server proxies `/api` to `http://localhost:5000` automatically.

Build for production:

```bash
npm run build
```

Output goes to `client/dist` — deploy this to Vercel/Netlify, or serve it from any static host / CDN.

## 3. Using the admin panel

1. Go to `/admin/login` and sign in.
2. **Properties** → **Add Property**: fill in basics, location, pricing, specs, description, highlights/amenities, upload cover + gallery images and a brochure PDF, add one or more **Floor Plan configurations** (each with its own room-dimension breakdown), assign a dedicated advisor, and set SEO fields.
3. Set **Status** to `Published` to make it live on the public site (it's `Draft` by default so you can prepare listings without exposing them).
4. **Leads** shows every callback/contact-form submission from the site, with status tracking (New → Contacted → Qualified → Closed/Lost).

Every field shown in the original design — price, specs, amenities, room dimensions, advisor contact, brochure file — is editable from this form. Nothing about a property is hardcoded on the frontend.

## 4. Deployment notes

- **Backend**: deploy to Render, Railway, or a VPS. Point `MONGO_URI` at your Atlas cluster and set `CLIENT_URL` to your live frontend domain (for CORS).
- **Frontend**: deploy `client/dist` to Vercel/Netlify. Since this is a single-page app, configure a catch-all rewrite to `index.html` (the routing config for this depends on your host — ask if you want this wired up for a specific provider).
- **Domain `/sitemap.xml` and `/robots.txt`**: these are served by the **backend**, not the frontend. Either proxy `yourdomain.com/sitemap.xml` to the API server at the hosting/DNS level, or point Google Search Console directly at `https://api.yourdomain.com/sitemap.xml`.
- Add real OG image at `client/public/og-default.jpg` and a real `favicon.ico` before going live.

## 5. Next steps (not in this first pass, by your choice)

- 3D Model tab: the data model (`threeDModel.modelUrl`, `status`) and admin toggle already exist — turning it "Live" for a property just needs a Three.js/`<model-viewer>` component swapped in on the frontend when you're ready.
- Razorpay/payment integration, multi-admin permissions UI, and email notifications for new leads can be added on top of this foundation whenever you need them.
