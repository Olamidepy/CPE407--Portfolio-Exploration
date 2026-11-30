<div align="center">

# 🎓 Lecturer Academic Portfolio

### Olayiwola Charles Adesoba · Research · Teaching · Publications

**A personal academic portfolio website, planned and built through the full Software Development Life Cycle (SDLC).**

*CPE 407 – Software Development · Coursework Project*

![Status](https://img.shields.io/badge/status-planning-blue)
![SDLC Phase](https://img.shields.io/badge/SDLC-requirements%20%26%20design-orange)
![Publications](https://img.shields.io/badge/publications-12-green)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Objectives](#-objectives)
3. [Design Inspiration](#-design-inspiration)
4. [Planned Site Structure](#-planned-site-structure)
5. [Publications](#-publications)
6. [Research Areas](#-research-areas)
7. [SDLC Approach](#-sdlc-approach)
8. [Functional & Non-Functional Requirements](#-functional--non-functional-requirements)
9. [Proposed Tech Stack](#-proposed-tech-stack)
10. [Proposed Folder Structure](#-proposed-folder-structure)
11. [Getting Started](#-getting-started)
12. [Git Workflow & Conventions](#-git-workflow--conventions)
13. [Testing Strategy](#-testing-strategy)
14. [Deployment Plan](#-deployment-plan)
15. [Roadmap](#-roadmap)
16. [Content Checklist](#-content-checklist)
17. [Contributing](#-contributing)
18. [License](#-license)
19. [Acknowledgements](#-acknowledgements)

---

## 🧭 Project Overview

This repository holds the source code and documentation for an **academic portfolio website** for a university lecturer in Computer Engineering. The site will present the lecturer's biography, research interests, peer-reviewed publications, teaching, projects and contact details in one clean, professional, mobile-friendly place.

The project is developed as coursework for **CPE 407 – Software Development**. Beyond producing a working website, the goal is to **demonstrate every phase of the SDLC** (requirements, design, implementation, testing, deployment and maintenance) with traceable artefacts in this repository.

| Item | Detail |
|---|---|
| **Course** | CPE 407 – Software Development |
| **Project type** | Academic portfolio website |
| **Subject** | Olayiwola Charles Adesoba, Computer Engineering |
| **Developer** | [@Olamidepy](https://github.com/Olamidepy) |
| **Current phase** | Requirements gathering & design |
| **Status** | 🟡 Planning (no site code yet) |

---

## 🎯 Objectives

- **Showcase scholarship.** Present all publications with title, venue, year, co-authors and a direct link or DOI.
- **Communicate expertise.** Make the lecturer's research areas (IoT, edge computing, deep learning, antennas & microwave imaging, digital technology adoption) clear within seconds of landing.
- **Support students.** Give students one place to find courses taught, office hours and contact details.
- **Invite collaboration.** Provide a clear path for researchers, industry partners and event organisers to get in touch.
- **Be easy to maintain.** Adding a new publication should mean editing one data file, not HTML.
- **Apply SDLC discipline.** Document each phase so the process is as visible as the product.

---

## 🎨 Design Inspiration

The visual direction is inspired by **[timiokoya.com](https://timiokoya.com/)**, a researcher/engineer/educator portfolio. Patterns we plan to adapt (not copy):

| Pattern on reference site | How we will adapt it |
|---|---|
| Hero with name, one-line role and two calls to action ("Get in Touch", "Read Full Bio") | Hero with name, title (Lecturer, Computer Engineering), short positioning line and two CTAs |
| Credentials list directly under the intro | Degrees and institutional affiliation under the hero |
| "What I Do": numbered capability cards (01–05) | Numbered cards for research & teaching areas |
| "Research & Recognition": publications listed as year · title · venue | Publication list with year, title, venue, co-authors, DOI and filter by topic/year |
| Row of scholar profile links (Google Scholar, ORCID, ResearchGate) | Same row of academic profile links |
| Highlights list (awards, grants, talks) | Highlights for awards, grants, supervision and talks |
| Captioned photo gallery | Gallery of lectures, labs, conferences and student projects |
| Closing "Let's Talk" CTA naming the audiences welcome | Contact CTA addressed to students, researchers and industry |
| Footer with repeated nav and social links | Same, plus department and university info |

**Improvements over the reference:**
- A full, filterable **Publications** page with citation export (BibTeX / APA).
- A dedicated **Teaching** section (courses, timetable, resources), which the reference home page lacks.
- No leftover placeholder content in production.
- Light / dark mode and accessibility built in from the start.

**Proposed visual language** (to be finalised in the design phase):
- Clean, academic, lots of whitespace; small uppercase "eyebrow" labels above section headings.
- Serif display font for headings, sans-serif for body text.
- Restrained palette: deep navy / academic blue accent, neutral greys, one highlight colour.

---

## 🗺️ Planned Site Structure

```
Home
├── Hero ─────────────── name, title, affiliation, CTAs
├── About / Bio ──────── biography, education, positions held
├── Research Interests ─ numbered focus-area cards
├── Publications ─────── filterable list, DOIs, citation export
├── Teaching ─────────── courses (e.g. CPE modules), resources, office hours
├── Projects ─────────── research & student projects, lab work
├── Highlights ───────── awards, grants, talks, supervision
├── Gallery ──────────── captioned photos
└── Contact ──────────── email, office address, form, academic profiles
```

| Section | Content | Priority |
|---|---|---|
| **Home / Hero** | Name, title, department, university, short bio line, CTAs | Must |
| **About** | Full biography, education, career history, professional memberships (e.g. COREN, NSE, IEEE) | Must |
| **Research Interests** | IoT & edge computing, deep learning for agriculture, antennas & microwave imaging, information systems | Must |
| **Publications** | All 12+ publications, searchable and filterable | Must |
| **Teaching** | Courses taught, course outlines, downloadable materials | Should |
| **Projects** | Featured research projects with summaries and links | Should |
| **Highlights** | Awards, grants, conference talks | Could |
| **Gallery** | Photos from lectures, labs, conferences | Could |
| **Contact** | Email, office location, contact form, Google Scholar / ORCID / ResearchGate links | Must |

---

## 📚 Publications

The 12 publications supplied for the site. Details were read from each article page where the page was reachable; rows marked **⚠️ to confirm** could not be read automatically and need their titles and details checked before launch.

| # | Year | Title | Authors | Venue | Link |
|---|---|---|---|---|---|
| 1 | — | ⚠️ *to confirm* | — | ITEGAM – Journal of Engineering and Technology for Industrial Applications (ITEGAM-JETIA) | [View](https://itegam-jetia.org/journal/index.php/jetia/en/article/view/860/564) |
| 2 | 2024 | Investigations on Input Impedance and Radiation Pattern of a UWB Antenna for Microwave Imaging | O. C. Adesoba et al. | Qeios (preprint) | [DOI: 10.32388/I6HHU2](https://doi.org/10.32388/I6HHU2) |
| 3 | 2024 | Digital Technology Adoption and Performance of Small and Medium Enterprises in Food, Drink and Beverages Industries in Ondo State, Nigeria | A. A. Taiwo, **O. C. Adesoba**, A. A. Kayode | Akungba Journal of Management, 6(1) | [View](https://ajm.org.ng/ajm-journal-archives/volume-6-issue-1/digital-technology-adoption-and-performance-of-small-and-medium-enterprises-in-food-drink-and-beverages-industries-in-ondo-state-nigeria/) |
| 4 | — | ⚠️ *to confirm* | — | ITEGAM-JETIA | [View](https://itegam-jetia.org/journal/index.php/jetia/en/article/view/1305/940) |
| 5 | 2025 | IoT-Based Home Control System Using NodeMCU and Firebase | P. O. Ayeni, **O. C. Adesoba** | Journal of Edge Computing, 4(1), pp. 17–34 | [DOI: 10.55056/jec.814](https://doi.org/10.55056/jec.814) |
| 6 | — | ⚠️ *to confirm* | — | IT Journal Research and Development (ITJRD), Universitas Islam Riau | [View](https://journal.uir.ac.id/index.php/ITJRD/article/view/22875/8519) |
| 7 | — | ⚠️ *to confirm* | — | JAISM (Bilijipub) | [PDF](https://jaism.bilijipub.com/article_242126_d32a856fa7597f7843aa56ff9914c04c.pdf) |
| 8 | 2026 | An Ensemble-Based Framework for Detecting Fake News and Mitigating Digital Misinformation | W. Lawal, U. Lawal, I. A. Makinde, … , **O. C. Adesoba** (19 authors) | FUTA Journal of Engineering and Engineering Technology, 20 (Special), pp. 135–151 | [DOI: 10.51459/futajeet.2026.20.special.579](https://doi.org/10.51459/futajeet.2026.20.special.579) |
| 9 | 2026 | Tomato Leaf Disease Classification Using a Mobile-Integrated Deep Learning Framework Based on Custom CNN and ResNet50 Models | **O. C. Adesoba**, W. O. Apena, F. M. Dahunsi, A. M. Ajayi | International Journal of Synergy in Engineering and Technology, 7(2), pp. 59–74 | [View](https://tatiuc.edu.my/ijset/index.php/ijset/article/view/326/209) |
| 10 | 2026 | MultiBranchFusionNet: A Lightweight Attention-Guided Dual-Branch Framework for Tomato Leaf Disease Classification Using Heterogeneous Field and Public Images | **O. C. Adesoba**, W. O. Apena, F. M. Dahunsi, A. M. Ajayi | AI Systems Engineering, 2(1) | [DOI: 10.64229/1k870c91](https://doi.org/10.64229/1k870c91) |
| 11 | — | ⚠️ *to confirm* | — | Journal hosted on ejManager | [PDF](https://www.ejmanager.com/fulltextpdf.php?mno=328623) |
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

## 🔬 Research Areas

Derived from the publication record:

| # | Area | Related publications |
|---|---|---|
| 01 | **Internet of Things & Edge Computing**: smart homes, smart waste monitoring, NodeMCU/Firebase systems | 5, 12 |
| 02 | **Deep Learning for Agriculture**: tomato leaf disease classification, CNN/ResNet50, attention-based lightweight models | 9, 10 |
| 03 | **Antennas & Microwave Imaging**: UWB antenna design, input impedance and radiation pattern analysis | 2 |
| 04 | **AI for Information Integrity**: ensemble models for fake news detection | 8 |
| 05 | **Digital Technology Adoption**: technology and SME performance in Nigeria | 3 |

---

## 🔄 SDLC Approach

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

### 1️⃣ Requirements Analysis
- **Activities:** stakeholder interview with the lecturer; review of reference portfolios (timiokoya.com and other academic sites); collection of publications, bio, photos and course list.
- **Deliverables:** `docs/requirements.md` (functional and non-functional requirements, user stories), content inventory.
- **Example user stories:**
  - *As a student,* I want to see the courses my lecturer teaches and how to reach them, so that I can get help.
  - *As a researcher,* I want to browse and filter publications by topic and year, so that I can find relevant work and cite it.
  - *As the lecturer,* I want to add a new publication by editing one file, so that the site stays current without a developer.

### 2️⃣ System Design
- **Activities:** sitemap and information architecture; low-fidelity wireframes; high-fidelity mock-ups (Figma); design tokens (colours, type scale, spacing); data model for publications/courses/projects.
- **Deliverables:** `docs/design/` (sitemap, wireframes, style guide), data schemas.

### 3️⃣ Implementation
- **Activities:** scaffold project; build reusable components (Navbar, Hero, SectionHeader, PublicationCard, CourseCard, ProjectCard, Footer); wire content from JSON/Markdown; add responsive layout, dark mode, SEO metadata.
- **Practices:** feature branches, conventional commits, pull-request reviews, linting and formatting on commit.

### 4️⃣ Testing
- **Activities:** unit tests for data utilities; component tests; end-to-end tests of navigation, publication filtering and contact form; accessibility, performance and cross-browser checks; user acceptance test with the lecturer.
- **Deliverables:** `docs/test-plan.md`, test reports, Lighthouse results.

### 5️⃣ Deployment
- **Activities:** CI pipeline (lint → test → build); deploy to a static host; configure custom domain and HTTPS; submit sitemap to search engines.
- **Deliverables:** live URL, deployment guide.

### 6️⃣ Maintenance
- **Activities:** add new publications and courses each semester; dependency updates; uptime and broken-link monitoring; analytics review.
- **Deliverables:** `docs/maintenance.md`, changelog.

---

## ✅ Functional & Non-Functional Requirements

### Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site shall display the lecturer's name, title, affiliation and photo on the home page. | Must |
| FR-02 | The site shall list all publications with title, authors, venue, year and link/DOI. | Must |
| FR-03 | Users shall be able to filter publications by year and research area, and search by keyword. | Should |
| FR-04 | Users shall be able to copy or download a citation (APA / BibTeX) for each publication. | Could |
| FR-05 | The site shall list courses taught with code, title and semester. | Should |
| FR-06 | The site shall provide a contact form that delivers messages to the lecturer's email. | Must |
| FR-07 | The site shall link to academic profiles (Google Scholar, ORCID, ResearchGate, LinkedIn). | Must |
| FR-08 | Content (publications, courses, projects) shall be editable through structured data files. | Must |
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

## 🛠️ Proposed Tech Stack

> ⚠️ **Proposed only.** The final stack will be agreed during the design phase.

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

## 📁 Proposed Folder Structure

> ⚠️ **Proposed only.** Shown for Option A; will be adjusted once the stack is agreed.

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
│   │   ├── teaching/
│   │   ├── projects/
│   │   └── contact/
│   ├── components/              # Navbar, Hero, PublicationCard, Footer, ...
│   ├── data/
│   │   ├── profile.json
│   │   ├── publications.json
│   │   ├── courses.json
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

## 🚀 Getting Started

### Prerequisites
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20 LTS or newer (once implementation starts)
- A code editor such as [VS Code](https://code.visualstudio.com/)

### Clone the repository

```bash
git clone https://github.com/Olamidepy/CPE407--Portfolio-Exploration.git
cd CPE407--Portfolio-Exploration
```

### Run locally *(available after the implementation phase)*

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:3000
npm run lint       # check code style
npm test           # run unit tests
npm run build      # production build
```

---

## 🌿 Git Workflow & Conventions

- **Branches:** `main` (stable, deployable) · `develop` (integration) · `feature/<name>` · `fix/<name>` · `docs/<name>`
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/), e.g.
  - `feat(publications): add year filter`
  - `fix(nav): close mobile menu on route change`
  - `docs(readme): update roadmap`
- **Pull requests:** every change to `main` goes through a PR with a short description and screenshots for UI changes.
- **Versioning:** [Semantic Versioning](https://semver.org/); releases tagged `v1.0.0`, `v1.1.0`, ...

---

## 🧪 Testing Strategy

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

## ☁️ Deployment Plan

1. Push to `main` triggers GitHub Actions: **lint → test → build**.
2. On success, the static build deploys automatically to **Vercel / Netlify** (or GitHub Pages).
3. Custom domain (e.g. `adesoba.com.ng` or a university sub-domain) with HTTPS.
4. Post-deploy checks: broken-link scan, Lighthouse audit, `sitemap.xml` submitted to Google Search Console.

---

## 🛣️ Roadmap

- [x] **Phase 0: Setup**: create repository and project README
- [ ] **Phase 1: Requirements**: interview lecturer, confirm content, finalise requirements doc
- [ ] **Phase 2: Design**: sitemap, wireframes, Figma mock-ups, style guide, agree tech stack
- [ ] **Phase 3: Implementation**
  - [ ] Project scaffold and CI
  - [ ] Layout: navbar, footer, theme
  - [ ] Home & About
  - [ ] Research interests
  - [ ] Publications page with filters and citation export
  - [ ] Teaching & Projects
  - [ ] Contact form
- [ ] **Phase 4: Testing**: unit, E2E, accessibility, performance, UAT
- [ ] **Phase 5: Deployment**: hosting, domain, SEO
- [ ] **Phase 6: Maintenance**: content update process, changelog

---

## 📋 Content Checklist

Information still needed from the lecturer:

- [ ] Professional headshot (high resolution)
- [ ] Full biography (short and long versions)
- [ ] Education history (degrees, institutions, years)
- [ ] Current position, department and office location
- [ ] Courses taught (codes, titles, semesters)
- [ ] Confirmed details for publications 1, 4, 6, 7 and 11
- [ ] Google Scholar, ORCID, ResearchGate and LinkedIn links
- [ ] Awards, grants, memberships and talks
- [ ] Project descriptions and images
- [ ] Preferred contact email and CV (PDF)

---

## 🤝 Contributing

This is a coursework project. Suggestions are welcome through Issues. For code changes:

1. Fork the repo and create a branch: `git checkout -b feature/your-feature`
2. Commit using Conventional Commits.
3. Push and open a pull request describing the change.

---

## 📄 License

Code in this repository is released under the [MIT License](LICENSE). Publication content, biography and images belong to their respective authors and publishers and are used with permission.

---

## 🙏 Acknowledgements

- **Olayiwola Charles Adesoba**, for the content and guidance.
- **CPE 407 – Software Development**, Department of Computer Engineering.
- Design inspiration: [timiokoya.com](https://timiokoya.com/).

<div align="center">

**Built by [Olamide](https://github.com/Olamidepy) for CPE 407 – Software Development**

</div>
