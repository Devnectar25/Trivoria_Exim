# TRIVORIA EXIM — Official Website

Official corporate website for **TRIVORIA EXIM**, an Indian exporter of sustainable handcrafted acacia wooden homeware, tableware, kitchenware, and lifestyle collections.

---

## 🛠 Tech Stack

- **Framework:** React 18
- **Bundler & Dev Server:** Vite 6
- **Routing:** React Router DOM 6
- **Styling:** Modular CSS with CSS Custom Properties (Design Tokens)
- **Path Aliasing:** `@/` mapped to `src/`

---

## 🚀 Run Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Folder Structure

```
Trivoria-Exim/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vite.config.js
│
├── docs/                             # Documentation and verification reports
│   └── reports/                      # Architectural reports & milestone docs
│
├── public/                           # Static public assets
│   └── images/
│       ├── brand/                    # Company logo and brand identity
│       ├── home/                     # Hero slides, collections, tableware, strip images
│       ├── about/                    # Founder photos, certificates, world map
│       ├── products/                 # Products hero, collection banners, gallery
│       ├── blog/                     # Featured images and inline article media
│       └── flags/                    # Export destination country flags
│
├── src/                              # Application source code
│   ├── components/
│   │   ├── layout/                   # Header, Footer, FloatingWhatsApp, ScrollToTop
│   │   ├── common/                   # Reusable components (Button, Lightbox)
│   │   ├── home/                     # Home page sections (Hero, Tableware, etc.)
│   │   └── blog/                     # BlogCard component
│   │
│   ├── pages/                        # Route pages (one component per route)
│   │   ├── Home.jsx
│   │   ├── AboutUs.jsx
│   │   ├── OurProducts.jsx
│   │   ├── Blog.jsx
│   │   ├── BlogPost.jsx
│   │   ├── Contact.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── ShippingPolicy.jsx
│   │   ├── TermsAndConditions.jsx
│   │   └── NotFound.jsx
│   │
│   ├── data/
│   │   └── content.js                # Single source of truth for text, content & image paths
│   │
│   ├── hooks/                        # Custom React hooks (useScrollToTop, useDocumentTitle, useMediaQuery)
│   ├── utils/                        # Pure utility helpers (formatters, text cleaners)
│   └── styles/
│       ├── variables.css             # Brand color tokens, typography & transitions
│       ├── base.css                  # CSS reset, base typography & link styles
│       └── global.css                # Global utilities, containers & buttons
│
└── _archive/                         # Archived non-app files (ignored by git)
    ├── duplicates/                   # Exact duplicate image files
    ├── html/                         # Scraped or reference HTML snapshots
    ├── metadata/                     # Download manifests and json summaries
    ├── screenshots/                  # Progress and verification screenshots
    ├── unused/                       # Unused assets
    └── scratch/                      # Temporary processing scripts
```

---

## 📝 Where to Edit Content & Images

### 1. Site Text and Copy
All website text, headings, descriptions, navigation items, contact details, product categories, and blog articles are centralized in:
- `src/data/content.js`

### 2. Images
Place images in the appropriate subfolder inside `public/images/`:
- `public/images/brand/` — Logo files
- `public/images/home/` — Hero slides, section photos, image strips
- `public/images/about/` — Founder portraits, certifications, factory photos
- `public/images/products/` — Category showcase and gallery photos
- `public/images/blog/` — Blog article featured and body images
- `public/images/flags/` — Destination flags

Update image paths in `src/data/content.js`. Images are referenced with root paths (e.g. `"/images/brand/logo.png"`).

### 3. Design Tokens & Styling
- Global variables (brand colors `#E46424`, `#9CD83C`, `#1B1B1B`, `#FAF6EF`, typography, spacing): `src/styles/variables.css`
- Base reset & HTML element defaults: `src/styles/base.css`
- Component-specific styles: located directly alongside each component (e.g., `Header.css` next to `Header.jsx`).
