# Solo Taxis Sheffield

Marketing website for **Solo Taxis** — a Sheffield-based taxi and private hire company. Built with React and Vite as a fast, mobile-friendly single-page application.

**Repository:** [github.com/omargti/SoloTaxis_Sheffield](https://github.com/omargti/SoloTaxis_Sheffield)

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 + custom design tokens (`src/index.css`) |
| UI components | Ant Design (FAQ accordion), Iconify icons |
| Fonts | Barlow Condensed (headings), DM Sans (body) |

---

## Getting started

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

The app runs at `http://localhost:5173` by default.

---

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Homepage | Hero, services, ride section, About Us, testimonials, app download, FAQ |
| `/booking` | Book online | Embedded TaxiCaller booking iframe |
| `/app` | Download app | App store links and mobile app features |
| `/drive/apply` | Join our team | Driver registration form |
| `/terms` | Terms of service | Legal terms |
| `/privacy` | Privacy policy | Privacy policy |

---

## Navigation

Header and footer quick links are defined in `src/shared/constants/navigation.js` and kept in sync.

| Link | Destination |
|------|-------------|
| **About Us** | `/#about-us` — scrolls to the About Us section on the homepage |
| **Download app** | `/app` |
| **Join our team** | `/drive/apply` |

The footer also lists services as bullet points (no dead links):

- Ride, Reserve, Airport Transfers, Corporate, Courier, Events & Tours

---

## Brand & contact constants

Centralised in `src/shared/constants/brand.js`:

| Constant | Value |
|----------|-------|
| `BRAND_NAME` | Solo Taxis |
| `PHONE_DISPLAY` | 0114 463 4444 |
| `PHONE_RAW` | 01144634444 |
| `APP_STORE_URL` | [iOS App Store](https://apps.apple.com/gb/app/solo-taxis/id6754282801) |
| `GOOGLE_PLAY_URL` | [Google Play](https://play.google.com/store/apps/details?id=com.taxicaller.SoloTaxis.app) |
| `FACEBOOK_URL` | Facebook profile |
| `INSTAGRAM_URL` | Instagram profile |
| `DRIVER_APPLY_EMAIL` | drivers@solotaxis.com |

Update these in one place to reflect changes across the site.

---

## Driver registration form

**Route:** `/drive/apply`

New drivers can submit an application with:

- Personal details (name, email, phone, postcode, address)
- Licence and vehicle information
- Availability and experience
- Optional message and GDPR consent

Submissions are emailed to **drivers@solotaxis.com** via [FormSubmit](https://formsubmit.co).

### First-time setup

When the first application is submitted, FormSubmit sends a **one-time activation email** to `drivers@solotaxis.com`. Click the activation link to enable delivery.

### Custom email endpoint

To use Formspree, Web3Forms, or another provider:

```env
VITE_DRIVER_FORM_ENDPOINT=https://your-endpoint-here
```

---

## Design system

Defined in `src/index.css`:

- **Theme:** Warm light palette — background `#F5F4F1`, white cards, charcoal text `#1A1A1F`
- **Primary red:** `#B91C1C`
- **Hero:** Dark photo overlay with white text
- **Footer:** Dark charcoal `#1A1A1F`
- **Buttons:** `.btn-primary`, `.btn-secondary`, `.btn-ghost`
- **Layout:** `.card`, `.card-elevated`, `.section-eyebrow`, `.section-heading`
- **Forms:** `.form-page`, `.form-input`, `.driver-form` (driver apply page)
- **Booking:** `.booking-page` — responsive full-height iframe layout

---

## Project structure

```
src/
├── App.jsx                    # Route definitions
├── main.jsx                   # App shell (Navbar, Footer, progress bar)
├── index.css                  # Design tokens and global styles
├── features/
│   ├── landing/               # Homepage sections
│   │   ├── landingmain.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── RideandAppSection.jsx
│   │   ├── AppDownloadBanner.jsx
│   │   ├── Testimonials.jsx
│   │   └── Faqs.jsx
│   ├── booking/Booking.jsx    # Online booking iframe
│   ├── app/App.jsx            # Download app page
│   ├── drive/DriverApply.jsx  # Driver registration form
│   ├── terms/Terms.jsx
│   └── privacy/Privacy.jsx
└── shared/
    ├── constants/
    │   ├── brand.js           # Brand name, URLs, phone, email
    │   └── navigation.js      # Header/footer nav links
    ├── layout/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    ├── ui/
    │   ├── button.jsx
    │   └── PageProgressBar.jsx
    └── utils/
        ├── scrollToSection.js
        └── submitDriverApplication.js
```

---

## Changelog — recent updates

Summary of changes made during development:

### Branding & content

- Renamed visible branding from `soloTaxis` / `SoloTaxis` to **Solo Taxis** sitewide
- Centralised brand constants (phone, app store links, social URLs) in `brand.js`
- Rewrote **About Us** section with professional Sheffield-focused copy
- Updated service card descriptions (Ride, Reserve, Airport, Corporate, Courier, Events & Tours)
- FAQ uses brand phone number from constants

### Design & UI

- Premium rebrand with **Barlow Condensed** and **DM Sans** fonts
- Warm light theme: off-white background, white cards, red primary `#B91C1C`
- Dark hero overlay with white text; dark charcoal footer
- Unified CTA buttons to red `btn-primary` style (Book Now, Book Online, Download app, Join our team)
- Added scroll progress bar (`PageProgressBar`)
- Navbar: phone number top-right, **Book a ride** CTA with calendar icon

### Navigation

- Simplified header: removed Ride, Drive, Business links
- Header links: **About Us**, **Download app**, **Join our team**
- About Us points to homepage section `/#about-us` with smooth scroll
- Footer: replaced dead link columns with services bullet list
- Footer quick links mirror header navigation
- Shared nav config in `navigation.js` keeps header and footer in sync

### Pages & features

- **`/booking`** — Mobile-friendly responsive iframe (uses `100dvh`), tap-to-call header
- **`/app`** — Dedicated download page with app store links and feature overview
- **`/drive/apply`** — Driver registration form emailing `drivers@solotaxis.com`
- Homepage hero CTAs: call, book online (`/booking`), download app (`/app`)
- Service cards link to **Book now** → `/booking`
- About section **Book with us** CTA → `/booking`
- Homepage driver panel CTA: **Join our team** → `/drive/apply`

### Utilities

- `scrollToSection.js` — Smooth scroll and cross-page hash navigation for About Us
- `submitDriverApplication.js` — FormSubmit integration for driver applications

### Developer setup

- Vite config prepared for dev/preview hosting (`host`, `allowedHosts` where applicable)

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production → `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint |

## Analytics and site verification

`index.html` loads Meta Pixel `2367997170308809`, GA4 `G-94HBC2013W`,
and the Google Search Console verification meta tag globally. Existing SEO tags
and structured data remain in the same head. Meta's no-JavaScript image is in the body.

`src/shared/analytics/MetaPageViews.jsx`, mounted inside `BrowserRouter` in
`src/main.jsx`, sends the initial Meta `PageView` and subsequent pathname/query
changes (including back/forward). A ref prevents React StrictMode effect replay
and same-page navigation from double-counting. Hash-only section scrolling is
not a new Meta page view. The head initializes the Pixel once per document and
does not send another JavaScript PageView.

GA4 sends its initial `page_view` through `gtag('config', ...)` and uses Enhanced
Measurement for React Router's browser history changes. **Required account
setting:** GA4 → Admin → Data collection and modification → Data streams → select
the web stream for `G-94HBC2013W` → Enhanced measurement gear → Page views →
Show advanced settings → enable **Page changes based on browser history events**,
then save. Do not add a second manual page-view listener or duplicate these tags
in a tag manager. See [Google's SPA guidance](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

### Local verification

1. Run `npm run build`, then `npm run preview`; open the URL Vite prints
   (normally `http://localhost:4173`). Tracking uses the real IDs locally too.
2. Use a browser without tracking blockers. Open DevTools → Network, enable
   Preserve log, then reload. Confirm successful loads of
   `https://connect.facebook.net/en_US/fbevents.js` and
   `https://www.googletagmanager.com/gtag/js?id=G-94HBC2013W`.
3. Filter Network for `facebook.com/tr`; check `id=2367997170308809` and
   `ev=PageView`. Navigate using site links to `/app`, `/drive/apply`, then use
   Back/Forward. Expect one Meta PageView per page transition. Clicking About Us
   while already on the homepage should not send another Meta PageView.
4. Filter for `g/collect`; inspect query/payload for `tid=G-94HBC2013W`,
   `en=page_view`, and `dl` matching the visited URL. Expect one initial event and
   one per history page change with the GA4 setting above enabled. The console
   expression `window.dataLayer.map(entry => Array.from(entry))` should include
   `js` and exactly one `config` for the measurement ID.
5. In DevTools Elements, inspect `<head>` and confirm exactly one
   `meta[name="google-site-verification"]` with content
   `5dtYbrDqsGpiYFhx1wuucbVWAUvRD0qGMHLDbh3uZpE`. Also check View Page Source.
6. Repeat the Meta reload/navigation checks using `npm run dev` (normally port
   5173) to verify that development StrictMode does not duplicate events.

### Production verification

1. Deploy `dist/`. Configure the host's SPA fallback to `index.html` and verify
   direct loads of `/app` and `/drive/apply` work.
2. Repeat the Network checks above on the public site. In Meta Events Manager,
   select Pixel `2367997170308809` → Test events → enter the production URL →
   Open website; navigate the site and confirm PageView events. Meta Pixel Helper
   can also confirm the ID and identify duplicate events.
3. Confirm the GA4 account setting above. Open GA4 → Reports → Realtime for the
   property containing `G-94HBC2013W`; visit the site and navigate several pages.
   Allow a few minutes for activity and `page_view` events to appear. Check
   requests as above to verify individual URLs and event counts; account filters
   can exclude your test traffic.
4. Open Search Console and select/add the exact production **URL-prefix**
   property (including `https://` and the correct www/non-www host). Choose
   HTML tag verification, confirm the supplied token matches, and click Verify.
   The tag must be visible in the deployed page source. Domain properties require
   DNS verification instead. Keep the tag after successful verification.

---

## Licence

Private project — Solo Taxis Ltd.
