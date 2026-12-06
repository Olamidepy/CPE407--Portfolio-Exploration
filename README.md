<div align="center">

# Academic Portfolio

### Engr. O. C. Adesoba · Research · Publications · Events

**A personal portfolio website for Engr. O. C. Adesoba, showcasing publications, events and research, planned and built through the full Software Development Life Cycle (SDLC).**

[ResearchGate profile](https://www.researchgate.net/profile/Olayiwola-Adesoba)

*CPE 407 – Software Development · Coursework Project*


</div>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Objectives](#objectives)
3. [Planned Site Structure](#planned-site-structure)
4. [Publications](#publications)
5. [Events](#events)
6. [Research Areas](#research-areas)
7. [SDLC Approach](#sdlc-approach)
8. [Functional & Non-Functional Requirements](#functional--non-functional-requirements)
9. [Proposed Tech Stack](#proposed-tech-stack)
10. [Proposed Folder Structure](#proposed-folder-structure)
11. [Getting Started](#getting-started)
12. [Git Workflow & Conventions](#git-workflow--conventions)
13. [Testing Strategy](#testing-strategy)
14. [Deployment Plan](#deployment-plan)
15. [Roadmap](#roadmap)
16. [Content Checklist](#content-checklist)
17. [Contributing](#contributing)
18. [License](#license)
19. [Acknowledgements](#acknowledgements)

---

## Project Overview

This repository holds the source code and documentation for the **personal portfolio website of Engr. O. C. Adesoba**, a lecturer in Computer Engineering. The site will bring together the lecturer's publications, events (trainings, workshops, conferences and talks), research interests, projects and contact details in one clean, professional, mobile-friendly place.

The project is developed as coursework for **CPE 407 – Software Development**. Beyond producing a working website, the goal is to **demonstrate every phase of the SDLC** (requirements, design, implementation, testing, deployment and maintenance) with traceable artefacts in this repository.

| Item | Detail |
|---|---|
| **Course** | CPE 407 – Software Development |
| **Project type** | Personal portfolio website (publications, events, research) |
| **Lecturer** | Engr. O. C. Adesoba, Computer Engineering |
| **ResearchGate** | [www.researchgate.net/profile/Olayiwola-Adesoba](https://www.researchgate.net/profile/Olayiwola-Adesoba) |
| **Team lead** | Olamide ([@Olamidepy](https://github.com/Olamidepy)) |
| **Current phase** | Phase 3: Implementation |
| **Status** | Site built with React, TypeScript, Vite and shadcn/ui |

---

## Objectives

- **Showcase scholarship.** Present all publications with title, venue, year, co-authors and a direct link or DOI.
- **Communicate expertise.** Make the lecturer's research areas (IoT, edge computing, deep learning, antennas & microwave imaging, digital technology adoption) clear within seconds of landing.
- **Document events.** Record trainings, workshops, conferences and talks with dates, locations, partners and photos.
- **Invite collaboration.** Provide a clear path for researchers, industry partners and event organisers to get in touch.
- **Be easy to maintain.** Adding a new publication should mean editing one data file, not HTML.
- **Apply SDLC discipline.** Document each phase so the process is as visible as the product.

---

## Planned Site Structure

```
Home
├── Hero ─────────────── name, title, affiliation, CTAs
├── About / Bio ──────── biography, education, positions held
├── Research Interests ─ numbered focus-area cards
├── Publications ─────── filterable list, DOIs, citation export
├── Projects ─────────── research & student projects, lab work
├── Events ───────────── trainings, workshops, conferences, talks
├── Highlights ───────── awards, grants, supervision
├── Gallery ──────────── captioned photos from events
└── Contact ──────────── email, office address, form, academic profiles
```

| Section | Content | Priority |
|---|---|---|
| **Home / Hero** | Name, title, department, university, short bio line, CTAs | Must |
| **About** | Full biography, education, career history, professional memberships (e.g. COREN, NSE, IEEE) | Must |
| **Research Interests** | IoT & edge computing, deep learning for agriculture, antennas & microwave imaging, information systems | Must |
| **Publications** | All 12+ publications, searchable and filterable | Must |
| **Projects** | Featured research projects with summaries and links | Should |
| **Events** | Trainings, workshops, conferences and talks with date, location, partners, summary and photos | Must |
| **Highlights** | Awards, grants, supervision | Could |
| **Gallery** | Photos from events, lectures and labs | Should |
| **Contact** | Email, office location, contact form, Google Scholar / ORCID / ResearchGate links | Must |

---

## Publications

The 12 publications supplied for the site. Details were read from each article page where the page was reachable; rows marked **to confirm** could not be read automatically and need their titles and details checked before launch.

| # | Year | Title | Authors | Venue | Link |
|---|---|---|---|---|---|
| 1 | — | Directional UWB Antenna for Breast Cancer Detection | *to confirm* | ITEGAM – Journal of Engineering and Technology for Industrial Applications (ITEGAM-JETIA) | [View](https://itegam-jetia.org/journal/index.php/jetia/en/article/view/860/564) |
| 2 | 2024 | Investigations on Input Impedance and Radiation Pattern of a UWB Antenna for Microwave Imaging | O. C. Adesoba et al. | Qeios (preprint) | [DOI: 10.32388/I6HHU2](https://doi.org/10.32388/I6HHU2) |
| 3 | 2024 | Digital Technology Adoption and Performance of Small and Medium Enterprises in Food, Drink and Beverages Industries in Ondo State, Nigeria | A. A. Taiwo, **O. C. Adesoba**, A. A. Kayode | Akungba Journal of Management, 6(1) | [View](https://ajm.org.ng/ajm-journal-archives/volume-6-issue-1/digital-technology-adoption-and-performance-of-small-and-medium-enterprises-in-food-drink-and-beverages-industries-in-ondo-state-nigeria/) |
| 4 | — | *to confirm* | — | ITEGAM-JETIA | [View](https://itegam-jetia.org/journal/index.php/jetia/en/article/view/1305/940) |
| 5 | 2025 | IoT-Based Home Control System Using NodeMCU and Firebase | P. O. Ayeni, **O. C. Adesoba** | Journal of Edge Computing, 4(1), pp. 17–34 | [DOI: 10.55056/jec.814](https://doi.org/10.55056/jec.814) |
| 6 | 2025 | A Deep Learning Approach for Disease Detection in Maize Crops | O. C. Adesoba et al. | IT Journal Research and Development (ITJRD), Universitas Islam Riau | [View](https://journal.uir.ac.id/index.php/ITJRD/article/view/22875/8519) |
| 7 | — | *to confirm* | — | JAISM (Bilijipub) | [PDF](https://jaism.bilijipub.com/article_242126_d32a856fa7597f7843aa56ff9914c04c.pdf) |
| 8 | 2026 | An Ensemble-Based Framework for Detecting Fake News and Mitigating Digital Misinformation | W. Lawal, U. Lawal, I. A. Makinde, … , **O. C. Adesoba** (19 authors) | FUTA Journal of Engineering and Engineering Technology, 20 (Special), pp. 135–151 | [DOI: 10.51459/futajeet.2026.20.special.579](https://doi.org/10.51459/futajeet.2026.20.special.579) |
| 9 | 2026 | Tomato Leaf Disease Classification Using a Mobile-Integrated Deep Learning Framework Based on Custom CNN and ResNet50 Models | **O. C. Adesoba**, W. O. Apena, F. M. Dahunsi, A. M. Ajayi | International Journal of Synergy in Engineering and Technology, 7(2), pp. 59–74 | [View](https://tatiuc.edu.my/ijset/index.php/ijset/article/view/326/209) |
| 10 | 2026 | MultiBranchFusionNet: A Lightweight Attention-Guided Dual-Branch Framework for Tomato Leaf Disease Classification Using Heterogeneous Field and Public Images | **O. C. Adesoba**, W. O. Apena, F. M. Dahunsi, A. M. Ajayi | AI Systems Engineering, 2(1) | [DOI: 10.64229/1k870c91](https://doi.org/10.64229/1k870c91) |
| 11 | — | *to confirm* | — | Journal hosted on ejManager | [PDF](https://www.ejmanager.com/fulltextpdf.php?mno=328623) |
| 12 | 2026 | Real-Time Smart Waste Monitoring Using IoT Technologies | **O. C. Adesoba**, S. O. Falade | Journal of Edge Computing, 5(2), pp. 290–305 | [DOI: 10.55056/jec.1272](https://doi.org/10.55056/jec.1272) |

> **Data source of truth:** in the build, publications will live in a single structured file (`src/data/publications.json`), and both this table and the website's Publications page will be generated from it.

**Proposed publication record schema:**

```json
{
  "id": "jec-2026-1272",
  "title": "Real-Time Smart Waste Monitoring Using IoT Technologies",
  "authors": ["Olayiwola C. Adesoba", "Samuel O. Falade"],
  "venue": "Journal of Edge Computing",
  "volume": "5",
  "issue": "2",
  "pages": "290-305",
  "year": 2026,
  "doi": "10.55056/jec.1272",
  "url": "https://acnsci.org/journal/index.php/jec/article/view/1272/1030",
  "type": "journal-article",
  "tags": ["IoT", "Smart Cities", "Edge Computing"]
}
```

---

## Events

Trainings, workshops, conferences and talks Engr. O. C. Adesoba has taken part in. The site will give each event its own card with date, location, partners, a short summary and photos.

| # | Event | Type | Location | Organisers / Sponsors | Date |
|---|---|---|---|---|---|
| 1 | Africa AI Upskilling Program: Train-the-Trainer | Training programme | Lagos, Nigeria | Sponsored by Google, in collaboration with AIM and FATE Foundation | *to confirm* |

**Proposed event record schema** (`src/data/events.json`):

```json
{
  "id": "africa-ai-upskilling-ttt",
  "title": "Africa AI Upskilling Program: Train-the-Trainer",
  "type": "training",
  "location": "Lagos, Nigeria",
  "date": "YYYY-MM-DD",
  "partners": ["Google", "AIM", "FATE Foundation"],
  "summary": "Short description of the programme and the lecturer's role.",
  "images": ["/images/events/africa-ai-upskilling/1.jpg"],
  "links": []
}
```

---

## Research Areas

Derived from the publication record:

| # | Area | Related publications |
|---|---|---|
| 01 | **Internet of Things & Edge Computing**: smart homes, smart waste monitoring, NodeMCU/Firebase systems | 5, 12 |
| 02 | **Deep Learning for Agriculture**: tomato leaf disease classification, CNN/ResNet50, attention-based lightweight models | 9, 10 |
| 03 | **Antennas & Microwave Imaging**: UWB antenna design, input impedance and radiation pattern analysis | 2 |
| 04 | **AI for Information Integrity**: ensemble models for fake news detection | 8 |
| 05 | **Digital Technology Adoption**: technology and SME performance in Nigeria | 3 |

---

## SDLC Approach

The project follows an **iterative Waterfall–Agile hybrid**: phases are completed in order with sign-off artefacts (as the course requires), while implementation runs in short sprints with feedback from the lecturer.

```mermaid
flowchart LR
    A[1. Requirements] --> B[2. Design]
    B --> C[3. Implementation]
    C --> D[4. Testing]
    D --> E[5. Deployment]
    E --> F[6. Maintenance]
    F -. feedback .-> A
```

### 1. Requirements Analysis (Completed)
- **Activities:** stakeholder interview with the lecturer; review of other academic portfolios; collection of publications, events, bio and photos.
- **Deliverables:** `docs/requirements.md` (functional and non-functional requirements, user stories), content inventory.
- **Example user stories:**
  - *As a visitor,* I want to see the trainings and events the lecturer has taken part in, so that I can understand their experience and impact.
  - *As a researcher,* I want to browse and filter publications by topic and year, so that I can find relevant work and cite it.
  - *As the lecturer,* I want to add a new publication by editing one file, so that the site stays current without a developer.

### 2. System Design
- **Activities:** sitemap and information architecture; low-fidelity wireframes; high-fidelity mock-ups (Figma); design tokens (colours, type scale, spacing); data model for publications/events/projects.
- **Deliverables:** `docs/design/` (sitemap, wireframes, style guide), data schemas.

### 3. Implementation
- **Activities:** scaffold project; build reusable components (Navbar, Hero, SectionHeader, PublicationCard, EventCard, ProjectCard, Footer); wire content from JSON/Markdown; add responsive layout, dark mode, SEO metadata.
- **Practices:** feature branches, conventional commits, pull-request reviews, linting and formatting on commit.

### 4. Testing
- **Activities:** unit tests for data utilities; component tests; end-to-end tests of navigation, publication filtering and contact form; accessibility, performance and cross-browser checks; user acceptance test with the lecturer.
- **Deliverables:** `docs/test-plan.md`, test reports, Lighthouse results.

### 5. Deployment
- **Activities:** CI pipeline (lint → test → build); deploy to a static host; configure custom domain and HTTPS; submit sitemap to search engines.
- **Deliverables:** live URL, deployment guide.

### 6. Maintenance
- **Activities:** add new publications and events as they happen; dependency updates; uptime and broken-link monitoring; analytics review.
- **Deliverables:** `docs/maintenance.md`, changelog.

---

## Functional & Non-Functional Requirements

### Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site shall display the lecturer's name, title, affiliation and photo on the home page. | Must |
| FR-02 | The site shall list all publications with title, authors, venue, year and link/DOI. | Must |
| FR-03 | Users shall be able to filter publications by year and research area, and search by keyword. | Should |
| FR-04 | Users shall be able to copy or download a citation (APA / BibTeX) for each publication. | Could |
| FR-05 | The site shall list events with date, location, partners, summary and photos. | Must |
| FR-06 | The site shall provide a contact form that delivers messages to the lecturer's email. | Must |
| FR-07 | The site shall link to academic profiles (Google Scholar, ORCID, ResearchGate, LinkedIn). | Must |
| FR-08 | Content (publications, events, projects) shall be editable through structured data files. | Must |
| FR-09 | The site shall provide a downloadable CV (PDF). | Should |

### Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | Lighthouse Performance score ≥ 90; first contentful paint under 1.5 s on 4G. |
| NFR-02 | Responsiveness | Fully usable from 320 px phones to wide desktop screens. |
| NFR-03 | Accessibility | Conforms to WCAG 2.1 AA; Lighthouse Accessibility ≥ 95. |
| NFR-04 | SEO | Semantic HTML, meta tags, Open Graph, `sitemap.xml`, Schema.org `Person` and `ScholarlyArticle` markup. |
| NFR-05 | Security | HTTPS only; contact form protected from spam; no secrets in the repo. |
| NFR-06 | Maintainability | Adding a publication requires editing only one data file. |
| NFR-07 | Compatibility | Latest two versions of Chrome, Firefox, Safari and Edge. |
| NFR-08 | Availability | 99.9% uptime via static hosting with CDN. |

---

## Proposed Tech Stack

> **Proposed only.** The final stack will be agreed during the design phase.

| Layer | Option A (recommended) | Option B (simplest) |
|---|---|---|
| Framework | [Next.js](https://nextjs.org/) (React, static export) | Plain HTML5 + CSS3 + JavaScript |
| Language | TypeScript | JavaScript (ES6+) |
| Styling | Tailwind CSS | Custom CSS with variables |
| Content | JSON / Markdown (MDX) files | JSON loaded with `fetch` |
| Animations | Framer Motion | CSS transitions |
| Forms | Formspree / EmailJS | Formspree |
| Icons | Lucide / React Icons | Font Awesome |
| Testing | Jest, React Testing Library, Playwright | Playwright |
| Quality | ESLint, Prettier, Husky, Lighthouse CI | HTML validator, Lighthouse |
| CI/CD | GitHub Actions | GitHub Actions |
| Hosting | Vercel or Netlify | GitHub Pages |
| Design | Figma | Figma |

---

## Proposed Folder Structure

> **Proposed only.** Shown for Option A; will be adjusted once the stack is agreed.

```
CPE407--Portfolio-Exploration/
├── .github/
│   └── workflows/
│       └── ci.yml               # lint, test, build on every push / PR
├── docs/                        # SDLC artefacts
│   ├── requirements.md
│   ├── design/
│   │   ├── sitemap.png
│   │   ├── wireframes/
│   │   └── style-guide.md
│   ├── test-plan.md
│   ├── deployment.md
│   └── maintenance.md
├── public/
│   ├── images/                  # profile photo, gallery
│   ├── cv/                      # downloadable CV (PDF)
│   └── favicon.ico
├── src/
│   ├── app/                     # pages / routes
│   │   ├── page.tsx             # Home
│   │   ├── about/
│   │   ├── research/
│   │   ├── publications/
│   │   ├── events/
│   │   ├── projects/
│   │   └── contact/
│   ├── components/              # Navbar, Hero, PublicationCard, Footer, ...
│   ├── data/
│   │   ├── profile.json
│   │   ├── publications.json
│   │   ├── events.json
│   │   └── projects.json
│   ├── lib/                     # helpers (citation formatting, filtering)
│   └── styles/
├── tests/
│   ├── unit/
│   └── e2e/
├── .gitignore
├── package.json
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20 LTS or newer (once implementation starts)
- A code editor such as [VS Code](https://code.visualstudio.com/)

### Clone the repository

```bash
git clone https://github.com/Olamidepy/CPE407--Portfolio-Exploration.git
cd CPE407--Portfolio-Exploration
```

### Run locally

The site is built with React, TypeScript, Vite, Tailwind CSS and shadcn/ui.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # type check and build to dist/
npm run preview    # serve the production build
```

### Site files

```
index.html                  page shell, fonts, metadata
src/App.tsx                 page layout
src/sections/               Hero, About, Research, Innovation, Publications, Events, Contact
src/components/ui/          shadcn/ui components (button, card, badge, input, separator, dialog)
src/components/motion.tsx   scroll reveals, split headings, reduced-motion support
src/data/site.ts            built-in publications, gallery, profile links
src/content/                content types, defaults, live content loader, custom sections
src/admin/                  admin panel at /#/admin (loaded only when opened)
src/lib/cloudinary.ts       Cloudinary URL helpers
supabase/                   database schema and optional seed
public/                     logo, favicon, patent certificate
```

Photos and the event video are served from Cloudinary with `f_auto,q_auto` (HEIC arrives as JPG, WebP or AVIF) and `c_fill,g_auto` for cropping. The hero portrait also uses `e_improve,e_sharpen`.

### Editing content

Content is edited in the admin panel at `/#/admin`. It covers photos (upload, captions, albums, the hero slideshow and deleting), page text, publications, research areas, events, education and appointments, the patent details, profiles, metrics, and new sections built from four layouts (text, cards, gallery, timeline).

Saved content lives in Supabase. Anything never saved falls back to the built-in content in `src/data/site.ts` and `src/content/`, so the site works even when the database is unreachable. Setup steps are in [docs/ADMIN_SETUP.md](docs/ADMIN_SETUP.md).

### Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes `dist/` on every push to `main`. In the repository settings, open Pages and set the source to GitHub Actions. The build uses relative paths, so it works under `/CPE407--Portfolio-Exploration/` without changes.

---

## Git Workflow & Conventions

- **Branches:** `main` (stable, deployable) · `develop` (integration) · `feature/<name>` · `fix/<name>` · `docs/<name>`
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/), e.g.
  - `feat(publications): add year filter`
  - `fix(nav): close mobile menu on route change`
  - `docs(readme): update roadmap`
- **Pull requests:** every change to `main` goes through a PR with a short description and screenshots for UI changes.
- **Versioning:** [Semantic Versioning](https://semver.org/); releases tagged `v1.0.0`, `v1.1.0`, ...

---

## Testing Strategy

| Level | What is tested | Tool |
|---|---|---|
| Unit | Citation formatter, publication filter/sort helpers | Jest |
| Component | Rendering of cards, nav, filters | React Testing Library |
| End-to-end | Navigation, search/filter, contact form submission, mobile menu | Playwright |
| Accessibility | Contrast, keyboard navigation, ARIA labels | axe, Lighthouse |
| Performance | Load time, image optimisation | Lighthouse CI |
| Cross-browser | Chrome, Firefox, Safari, Edge; Android & iOS | Manual / BrowserStack |
| Acceptance | Content accuracy and overall satisfaction | Review session with the lecturer |

---

## Deployment Plan

1. Push to `main` triggers GitHub Actions: **lint → test → build**.
2. On success, the static build deploys automatically to **Vercel / Netlify** (or GitHub Pages).
3. Custom domain (e.g. `adesoba.com.ng` or a university sub-domain) with HTTPS.
4. Post-deploy checks: broken-link scan, Lighthouse audit, `sitemap.xml` submitted to Google Search Console.

---

## Roadmap

- [x] **Phase 0: Setup**: create repository and project README
- [x] **Phase 1: Requirements**: interview lecturer, confirm content, finalise requirements doc
- [x] **Phase 2: Design**: black and grey palette, Poppins type, shadcn/ui, stack agreed (React, TypeScript, Vite)
- [ ] **Phase 3: Implementation**
  - [x] Layout: navbar, footer, theme, motion toggle
  - [x] Home & About
  - [x] Research interests
  - [x] Innovation & Patent (Imole De)
  - [x] Publications with filters and search
  - [x] Events and gallery
  - [x] Contact via academic and social profiles
  - [ ] Citation export
  - [x] CI build and GitHub Pages deploy
- [ ] **Phase 4: Testing**: unit, E2E, accessibility, performance, UAT
- [ ] **Phase 5: Deployment**: hosting, domain, SEO
- [ ] **Phase 6: Maintenance**: content update process, changelog

---

## Content Checklist

Information still needed from the lecturer:

- [ ] Professional headshot (high resolution)
- [ ] Full biography (short and long versions)
- [ ] Education history (degrees, institutions, years)
- [ ] Current position, department and office location
- [ ] Confirmed details for publications 4, 7 and 11
- [x] ResearchGate profile
- [ ] Google Scholar, ORCID and LinkedIn links
- [ ] Date, role and photos for the Africa AI Upskilling Train-the-Trainer programme
- [ ] Other events (workshops, conferences, talks)
- [ ] Awards, grants, memberships and talks
- [ ] Project descriptions and images
- [ ] Preferred contact email and CV (PDF)

---

## Contributing

This is a coursework project. Suggestions are welcome through Issues. For code changes:

1. Fork the repo and create a branch: `git checkout -b feature/your-feature`
2. Commit using Conventional Commits.
3. Push and open a pull request describing the change.

---

## License

Code in this repository is released under the [MIT License](LICENSE). Publication content, biography and images belong to their respective authors and publishers and are used with permission.

---

## Acknowledgements

- **Engr. O. C. Adesoba**, for the content and guidance.
- **CPE 407 – Software Development**, Department of Computer Engineering.

<div align="center">

**Built by team lead [Olamide](https://github.com/Olamidepy) for CPE 407 – Software Development**

</div>
