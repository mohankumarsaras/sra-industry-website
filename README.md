# SRA Industries — Official Corporate & Product Website

**SRA Industries** manufactures and supplies heavy-duty mineral grinding and processing machinery, led by the **BM Series Raymond-Type Roller Mills** (`BM3`, `BM4`, `BM6`, `BM8`). Established in 2026 in Salem, Tamil Nadu, India, and backed by a team of **20+ experienced engineers** with **100+ projects** delivered across India, SRA Industries provides end-to-end engineering solutions from machine design and manufacturing to on-site erection, commissioning, and operation.

---

## 1. Business Scope & Core Offerings

SRA Industries serves industrial mineral processing plants requiring controlled particle size reduction, reliable throughput, and durable mechanical components.

### Core Services & Machinery
1. **Raymond Roller Grinding Machines (`BM3`, `BM4`, `BM6`, `BM8`)**
   - **BM3**: 3 Rollers | 12" Roll Size | 880 mm Bull Ring | `100 kg to 1.5 tons/hour`
   - **BM4**: 4 Rollers | 12" Roll Size | 1000 mm Bull Ring | `300 kg to 2.5 tons/hour`
   - **BM6**: 3 Rollers | 20" Roll Size | 1385 mm Bull Ring | `1 to 8 tons/hour`
   - **BM8**: 4 Rollers | 20" Roll Size | 1700 mm Bull Ring | `2 to 12 tons/hour`
2. **Jaw Crushers** — Primary size reduction for hard, abrasive mineral lumps.
3. **Vibrators** — Controlled vibratory feeding and bulk material flow regulation.
4. **Ball Mills** — Continuous fine and ultrafine grinding circuits.
5. **Screeners** — Multi-deck particle size separation and mesh classification.
6. **Conveyors** — Belt and screw conveyors for automated plant material handling.
7. **Erection, Commissioning & Machine Running** — Complete on-site installation, alignment, trial runs, and operator handover.

### Minerals Processed
Calcite, Barite, Limestone, Magnesite, Dolomite, Bentonite, Iron Ore, and allied industrial minerals.

### Official Business Details
- **Proprietor**: SYEDISMAIL S
- **Registered Office**: 290/1, Karungalpatty Main Road, Salem – 636006, Tamil Nadu, India
- **Factory / Works**: 1/4, Linga Bhairavi Kovil, Saminaickenpatty, Omlur (Tk), Salem – 636011
- **Mobile / WhatsApp**: `+91 79049 93403`
- **Email**: `sraindustriestn@gmail.com`
- **Website**: `sraindustries.in`
- **GSTIN**: `33EGXPS5440D1Z1`

---

## 2. Website Scope & Page Structure

The application is built as a fast, responsive Single Page Application (SPA) using **React 19**, **Vite 6**, **React Router DOM v7**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

### Routes
| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | `Home` | Hero banner, Engineering Experience, Company Introduction, BM Series Model Comparison, Typical Applications, Engineering Benchmarks, and Direct RFQ CTA. |
| `/services` | `Services` | Overview of all 7 engineering services with direct links to dedicated detail pages and RFQ triggers. |
| `/services/:serviceId` | `ServiceDetail` | Detailed engineering scope, key features, typical applications, and interactive BM Series model comparison (for Raymond Roller Grinding Machines). |
| `/about` | `About` | Company profile, Salem office & works details, engineering experience, project know-how, commitment, and interactive Proprietor profile modal. |
| `/contact` | `Contact` | Verified contact directory and validated Technical RFQ / Enquiry form. |
| `*` | `NotFound` | Custom 404 recovery page with navigation back to Home and Services. |

---

## 3. Components & Project Structure

```text
sra-industry-website/
├── public/
│   ├── assets/images/       # Proprietor portrait & logo assets
│   ├── robots.txt           # Search engine crawler directives
│   └── sitemap.xml          # XML sitemap for Google & Bing indexing
├── src/
│   ├── components/common/
│   │   ├── Button.jsx       # Reusable pill-shaped CTA buttons with icon alignment
│   │   ├── GlassCard.jsx    # Rounded white highlight cards with drop shadows
│   │   ├── QuoteModal.jsx   # Global centered RFQ popup modal (via React Portal)
│   │   ├── SectionHeading.jsx # Consistent section badge, title, and subtitle
│   │   └── SraLogo.jsx      # Text-based SVG logo ("SRA" / "INDUSTRIES")
│   ├── context/
│   │   └── QuoteModalContext.jsx # Global state for opening/closing the RFQ modal
│   ├── data/
│   │   └── companyData.js   # Centralized company info, BM Series specs, and services catalog
│   ├── layouts/
│   │   ├── MainLayout.jsx   # Shared layout wrapper with animated route transitions
│   │   ├── Navbar.jsx       # Sticky responsive header with mobile drawer
│   │   └── Footer.jsx       # Responsive footer with quick links, top services, and contact info
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── ServiceDetail.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── EngineeringExperienceSection.jsx
│   │   ├── CompanyIntroSection.jsx
│   │   ├── ServicesPreviewSection.jsx
│   │   ├── WhyChooseUsSection.jsx
│   │   ├── StatisticsSection.jsx
│   │   └── ContactCTASection.jsx
│   ├── routes/index.jsx     # Route definitions & automatic ScrollToTop
│   └── styles/index.css     # Tailwind CSS v4 & Yellow/Black/White theme tokens
├── index.html               # SEO meta tags, Open Graph, Twitter Cards & Schema.org JSON-LD
└── package.json
```

---

## 4. SEO & High-Reach Recommendations

The site is pre-configured for strong organic visibility on Google Search and B2B industrial directories:

1. **Implemented Technical SEO**:
   - **Meta Tags & Crawler Directives**: `robots`, `googlebot`, `bingbot`, and canonical URL (`https://sraindustries.in/`) in `index.html`.
   - **Local & Regional Geo-Tagging**: `geo.region` (`IN-TN`), `geo.placename` (`Salem, Tamil Nadu, India`), and GPS coordinates (`11.6643, 78.1460`).
   - **Schema.org JSON-LD (`@graph`)**: Structured data for `Organization`, `WebSite`, `LocalBusiness`, and `OfferCatalog` (`BM3`, `BM4`, `BM6`, `BM8` product schemas).
   - **Sitemap & Robots**: `public/sitemap.xml` and `public/robots.txt` are bundled automatically into `dist/`.

2. **Recommended Next Steps for Maximum Reach**:
   - **Google Search Console**: Submit `https://sraindustries.in/sitemap.xml` after deploying to production to accelerate indexing of all service pages.
   - **Google Business Profile**: Link `https://sraindustries.in` to your Salem factory/office listing on Google Maps for local B2B discovery.
   - **RFQ Backend Integration**: Connect `QuoteModal.jsx` and `Contact.jsx` to an email/CRM webhook (e.g., Formspree, EmailJS, or a serverless Worker endpoint) to receive instant WhatsApp/email notifications on every RFQ submission.

---

## 5. Development & Deployment

### Local Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

The production output in `dist/` is lightweight (~475 kB JS, ~38 kB CSS) and fully compatible with **Cloudflare Pages / Workers**, **Vercel**, and **Netlify**.
