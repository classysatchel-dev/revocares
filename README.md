# Revocare — Medical Billing Solutions (Next.js)

The **Revocare** website (`revocares.com`) — a premium, animated medical billing & revenue
cycle management site built with **Next.js 14 (App Router) + React**. Every page is prerendered
to static HTML at build time, so you get React's developer experience with static-fast loads
and great SEO.

- **Font:** Montserrat (via `next/font`)
- **Brand colors:** navy `#16365c` + teal `#16b8c6` (CSS variables at the top of
  `app/globals.css`)
- **Logo / favicon:** your PNGs in `public/` (`logo.png`, `favi.png`)

## Run it locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build).

## Project structure

```
app/                       # routes (App Router)
  layout.jsx               # shared shell: TopBar + Header + Footer + Enhancements
  globals.css              # the full design system + animations
  page.jsx                 # Home
  services/page.jsx        # Services overview
  services/[slug]/page.jsx # 7 service detail pages (data-driven)
  specialties/…            # overview + 21 specialty detail pages (data-driven)
  leadership-team, join-our-team, our-passion, client-testimonials
  code-of-conduct, data-privacy-hipaa-compliance, book-appointment
components/                # Header, Footer, TopBar, Enhancements (animations),
                           # QuoteForm, icons, ui, blocks
lib/data.js                # ALL site content (services, specialties, text, contact)
public/                    # logo.png, favi.png, logo-full.png  ← drop images here
legacy-static/             # the earlier plain-HTML version (kept as a backup)
```

## Editing content

Almost everything (service copy, specialties, testimonials, phone/email) lives in
**`lib/data.js`** — edit there and every page updates automatically. The service and specialty
detail pages are generated from that data via dynamic routes, so adding a service/specialty is
just a new entry in the array.

## Animations

Handled by `components/Enhancements.jsx` (scroll-reveal, counters, hero bars, bubbles, scroll
progress, back-to-top) and re-run on client-side navigation. Respects `prefers-reduced-motion`.

## Adding your images / video

Drop files in **`public/`** and reference them as `/yourfile.jpg`. The placeholder frames are
`<MediaFrame>` components (e.g. "Add team / office image here") — pass a `src`:

```jsx
<MediaFrame src="/team.jpg" alt="Our team" />
```

Image-generation prompts (luxury / minimal / premium, for Flux/Flow) are in
`legacy-static/IMAGE-PROMPTS.md`.

## Deploy to Vercel

Vercel auto-detects Next.js — no config needed.

**Dashboard:** push to GitHub → vercel.com → **Add New → Project** → import the repo → **Deploy**.
Framework preset is detected as **Next.js**; leave build settings default.

**CLI:**
```bash
npm i -g vercel
vercel          # link + preview deploy
vercel --prod   # production
```

### Connect `revocares.com`
1. Buy the domain at any registrar.
2. Vercel → **Project → Settings → Domains → Add** → `revocares.com`.
3. Set the DNS records Vercel shows (A `@ → 76.76.21.21`, CNAME `www → cname.vercel-dns.com`),
   or point nameservers to Vercel. HTTPS is automatic.

> The quote/contact form validates and shows a success message but **does not send data
> anywhere yet** — wire it to Formspree, Resend, or a route handler when ready.


---

## 📸 Image Integration Guide

### Images Added to Website

I've integrated 9 professional images into your website. Placeholder files have been created in `public/images/` directory. You need to replace these placeholders with your actual images.

**Image Files to Replace:**

1. `public/images/analytics-dashboard.jpg` - Analytics dashboard (Image 1)
2. `public/images/medical-heartbeat.jpg` - Medical pulse graphic (Image 2)
3. `public/images/executive-portrait.jpg` - CEO portrait (Image 3) ✅ Used on Home & Leadership pages
4. `public/images/abstract-ocean-waves.jpg` - Ocean waves background (Image 4)
5. `public/images/receptionist.jpg` - Receptionist with headset (Image 5)
6. `public/images/medical-desk.jpg` - Medical desk setup (Image 6)
7. `public/images/doctor-patient.jpg` - Doctor consultation (Image 7)
8. `public/images/abstract-waves-bright.jpg` - Bright abstract waves (Image 8)
9. `public/images/office-team.jpg` - Team collaboration (Image 9) ✅ Used on Home page

### Where Images Are Currently Used:

- **Home Page** (`app/page.jsx`):
  - `/images/office-team.jpg` in "Why Revocare" section
  - `/images/executive-portrait.jpg` in Leadership section

- **Leadership Team Page** (`app/leadership-team/page.jsx`):
  - `/images/executive-portrait.jpg` for CEO portrait

### How to Add Your Images:

1. Save your 9 images with the exact filenames listed above
2. Replace the placeholder files in `public/images/` directory
3. Recommended image specifications:
   - Format: JPG (for photos) or WebP (for best performance)
   - Dimensions: 800x600px minimum for landscape, 600x800px for portrait
   - File size: Optimize to under 500KB each for fast loading

### Additional Documentation:

- See `IMAGE_MAPPING.md` for detailed image usage throughout the site
- See `DEPLOYMENT_GUIDE.md` for complete Netlify deployment instructions

---

## 🚀 Deploy to Netlify (Alternative to Vercel)

### Quick Netlify Deployment:

1. **Prepare Images**: Replace placeholder files in `public/images/` with your actual images
2. **Test Build**: Run `npm run build` locally to ensure everything works
3. **Deploy**:
   - Go to [Netlify](https://app.netlify.com)
   - Drag & drop your project folder (or connect Git repo)
   - Netlify auto-detects Next.js configuration
4. **Live Site**: Your site will be at `https://your-site-name.netlify.app`

**Configuration included:** `netlify.toml` file is already set up for optimal deployment.

### What's Ready for Deployment:

✅ Next.js 14 App Router configured  
✅ All pages are production-ready  
✅ Image placeholders created (just replace with real images)  
✅ Netlify configuration file included  
✅ Build scripts configured  
✅ Responsive design implemented  

### Before Deploying:

- [ ] Replace all 9 placeholder images in `public/images/`
- [ ] Update company contact info in `lib/data.js` (phone, email)
- [ ] Test locally with `npm run build && npm start`
- [ ] Review all pages for content accuracy

---

**For detailed deployment instructions, see `DEPLOYMENT_GUIDE.md`**
