# RozKeTools Premium Ad Cloud

A fast, dark-themed, responsive Adsterra monetization platform and free online utility website built with React, Vite, and Tailwind CSS.

## Key Architecture

- **`src/config/ads.js`** (`AD_MASTER_CODES`): Centralized Ad Master Control configuration for all **16 Adsterra ad formats**, **39 unique page/device placement slots**, **Smartlink destinations & offer cards**, **Popunder frequency policy**, and **Fixed Social Bar**.
- **`src/components/AdSlot.jsx`**: Universal ad container (`AdSlot`), 5-zone top banner rail (`TopAdvertisementZones`), transparent Smartlink CTA buttons (`SmartlinkButton`), user-initiated Popunder module (`PopunderIntegration`), and safe-spacing `FixedSocialBar`.
- **`src/components/AdManager.jsx`**: Visual dashboard (`/ad-manager`) to paste official Adsterra scripts, toggle individual formats/placements, control desktop vs. mobile visibility, and export/copy the updated `src/config/ads.js` file without editing individual pages.
- **12 Working Browser-Based Tools** (`/src/tools/`): Percentage Calculator, Age Calculator, GST Calculator, Marks Calculator, Attendance Calculator, Unit Converter, Word Counter, Character Counter, Text Case Converter, Image Compressor, Image Resizer, and PDF Utilities (100% client-side privacy).
- **SEO & Bilingual Support**: English & Hindi UI copy, structured JSON-LD (`SoftwareApplication`, `FAQPage`, `Article`, `BreadcrumbList`), `public/robots.txt`, and `public/sitemap.xml`.

---

## How to Add Your Official Adsterra Codes

> **Important:** RozKeTools ships with **zero fabricated publisher IDs, zone keys, or ad URLs**. Every slot displays a clean replace-ready fallback until you insert your official Adsterra tags.

### Option A: Using the Built-In Ad Manager UI (Recommended)
1. Open the app and navigate to **Ad Manager** (`/ad-manager` or click **Deploy Faster** in the header).
2. In the **16 Ad Formats** tab, select any format (for example, `728×90 Leaderboard`, `320×50 Mobile Banner`, `300×250 Medium Rectangle`, `Native Banner`, or `160×600 Wide Skyscraper`).
3. Paste your official Adsterra `<script>` invocation snippet into the code box. Every mapped slot across Homepage, Tool Pages, and Blog Articles inherits that format code automatically.
4. *(Optional)* Switch to **Page Placements (39)** to toggle individual slots on/off, adjust Desktop/Mobile visibility, or paste a slot-specific zone override for A/B testing.
5. Open **Smartlink System**, **Popunder Policy**, and **Social Bar** tabs to paste your official Adsterra Direct Link URLs and script tags.
6. Click **Copy AD_MASTER_CODES JS** and replace the contents of `src/config/ads.js` before running your production build.

### Option B: Direct File Edit (`src/config/ads.js`)
Open `src/config/ads.js` and paste your official Adsterra snippets inside:
- `AD_MASTER_CODES.formats.<format_key>.code`
- `AD_MASTER_CODES.placements.<slot_id>.code` (optional per-slot override)
- `AD_MASTER_CODES.smartlinks.mainOffer.destinationUrl` / `secondaryCta` / `contentRecommendation` / `offerCards`
- `AD_MASTER_CODES.popunder.code` (or `scriptUrl`) — strictly user-initiated and session-capped
- `AD_MASTER_CODES.socialBar.code`

### Duplicate-Script & Policy Safety
- `src/utils/adScriptLoader.ts` prevents duplicate external script loading across route transitions and enforces a single instance for Social Bar and Popunder scripts.
- **Popunder** is disabled by default and only triggers on an explicit user click (`triggerUserInitiatedPopunder`) subject to `sessionFrequencyCap`.
- **Performance Dashboard** displays real inventory metrics calculated from `AD_MASTER_CODES`, while simulated Revenue / Impressions / Clicks / RPM cards are explicitly marked **`DEMO DATA`** until connected to your live Adsterra reporting API.

---

## Local Development & Static Deployment

### 1. Run Locally
```bash
npm install
npm run dev
```

### 2. Build Static Production Bundle
```bash
npm run build
```
The production-ready static files are generated in `dist/`.

### 3. Deploy to Static Hosting
- **Netlify**: Drag and drop `dist/` or connect your Git repository (`Build command: npm run build`, `Publish directory: dist`). SPA routing is preconfigured via `public/_redirects`.
- **Vercel**: Import repository with Vite preset (`Build command: npm run build`, `Output directory: dist`).
- **Cloudflare Pages**: Connect repository (`Build command: npm run build`, `Build output directory: dist`).

Before going live, update `public/sitemap.xml` and `public/robots.txt` with your production domain, and connect the Contact Us form (`src/pages/LegalPages.tsx`) to your real support email endpoint.
