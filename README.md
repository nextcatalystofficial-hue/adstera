# RozKeTools Premium Ad Cloud

A fast, dark-themed, responsive Adsterra monetization platform and free online utility website built with React, Vite, and Tailwind CSS.

## Key Architecture

- **`src/config/ads.js`** (`AD_MASTER_CODES`): Centralized Ad Master Control configuration for all **16 Adsterra ad formats**, **39 unique page/device placement slots**, **Smartlink destinations & offer cards**, **Popunder frequency policy**, and **Fixed Social Bar**.
- **`src/components/AdSlot.jsx`**: Universal ad container (`AdSlot`), 5-zone top banner rail (`TopAdvertisementZones`), transparent Smartlink CTA buttons (`SmartlinkButton`), user-initiated Popunder module (`PopunderIntegration`), and safe-spacing `FixedSocialBar`.
- **`src/components/AdManager.jsx`**: Visual dashboard (`/ad-manager`) to paste official Adsterra scripts, toggle individual formats/placements, control desktop vs. mobile visibility, and export/copy the updated `src/config/ads.js` file without editing individual pages.
- **12 Working Browser-Based Tools** (`/src/tools/`): Percentage Calculator, Age Calculator, GST Calculator, Marks Calculator, Attendance Calculator, Unit Converter, Word Counter, Character Counter, Text Case Converter, Image Compressor, Image Resizer, and PDF Utilities (100% client-side privacy).
- **SEO & Bilingual Support**: English & Hindi UI copy, structured JSON-LD (`SoftwareApplication`, `FAQPage`, `Article`, `BreadcrumbList`), `public/robots.txt`, and `public/sitemap.xml`.

---

## Integrated Adsterra Ad Units (Units A–J)

All 10 supplied ad units are preserved verbatim inside `src/config/ads.js` (`AD_MASTER_CODES`):

| Unit | Type / Size | Status by Default | Mapped Placements |
| --- | --- | --- | --- |
| **Unit B** | Native Banner (`container-a0e7ce94ab071c5f114723bff23b42af`) | **Enabled** | Below Homepage Hero, Tool Related Section, Blog Related Section (single container per page, once-per-session script load) |
| **Unit E** | Banner `468 × 60` | **Enabled** | Mid-content / instructions (`>= 468px` width only) |
| **Unit F** | Banner `300 × 250` | **Enabled** | Between tool sections, below tool results, mid-article (desktop & mobile) |
| **Unit G** | Banner `160 × 600` | **Enabled** | Desktop sticky sidebar rail (`>= 1024px`) |
| **Unit H** | Banner `160 × 300` | **Enabled** | Wide desktop sidebar (`>= 1280px` only) |
| **Unit I** | Banner `320 × 50` | **Enabled** | Mobile header & mobile footer (`< 768px`) |
| **Unit J** | Banner `728 × 90` | **Enabled** | Desktop header & desktop footer (`>= 768px` & container `>= 728px`) |
| **Unit A** | External Script (`abscloud.org/1/...`) | **Disabled by default** | Stored in `AD_MASTER_CODES.popunder` — verify format & compliance in Adsterra before enabling |
| **Unit C** | External Script (`bauval.org/14/...`) | **Disabled by default** | Stored in `AD_MASTER_CODES.socialBar` — verify format & non-intrusive display before enabling |
| **Unit D** | Smartlink (`araplhn.org/4/...`) | **Disabled by default** | Stored in `AD_MASTER_CODES.smartlinks` — never auto-redirects; enable manually only as a clearly labeled sponsored link |

### Managing Ads & Adsterra Network Filtering
- **Centralized Control**: Open `/ad-manager` to toggle any unit or placement on/off, adjust desktop vs. mobile visibility, or export updated `src/config/ads.js` code.
- **Technical Safeguards**: `src/utils/adScriptLoader.ts` isolates each `atOptions` banner in its own same-origin iframe (preventing global `atOptions` collisions), deduplicates external scripts across SPA navigation, guards fixed banners with `ResizeObserver`, and lazy-loads below-the-fold slots.
- **Manual Network Filtering Required**: Client-side HTML/JS cannot filter ad creatives served inside third-party ad network scripts. Configure Adsterra Publisher Dashboard filters manually to block adult, gambling, malware, or deceptive ad categories.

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
