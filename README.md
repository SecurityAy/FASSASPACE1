# FASSA Space

**FASSA Space** is the official digital platform of the **Faculty of Science Students' Association (FASSA), University of Ibadan**. It is one central hub that connects science students with their faculty leadership, academic resources, activities and other key information.

FASSA Space is built to improve communication, transparency and student participation. It brings the Faculty of Science community together on one accessible platform. Students can get course materials, check timetables, follow faculty activities and reach their representatives, which makes faculty life easier for every science student.

The platform keeps the identity and legacy of the association and gives the students of the Faculty of Science a modern digital experience.

---

## 📑 Table of Contents

- [Key Features](#-key-features)
- [Current Implementation Status](#-current-implementation-status)
- [Frontend Work Remaining](#-frontend-work-remaining)
- [Design System](#-design-system)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Key Features

### 🏛 Faculty Management & Leadership
One directory for faculty and departmental leadership, so students can find their representatives more easily.

- **Faculty Executives:** Profiles of FASSA executives, with their portfolios, responsibilities and contact details.
- **Department Executives:** Separate directories for the executives of each department in the Faculty of Science.
- **Faculty SRC Representatives:** Profiles and contact details of the faculty's Students' Representative Council members.
- **Governance Overview:** How the association is structured, who is responsible for what and how it is run.

### 🏠 Home & Faculty Updates
The landing page for everything happening in the Faculty of Science.

- The latest faculty announcements and important updates.
- Featured activities and upcoming events.
- Quick links to academic resources and key student tools.
- Highlights from faculty leadership and the departments.

### 📅 Academic Timetable
A timetable system that helps students stay organised through the semester.

- Faculty and departmental timetables.
- Lecture schedules with courses, venues and times, laid out clearly.
- Timetables organised by semester.
- Easy navigation, with timetables kept up to date.

### 📊 Monthly Faculty Activity Reports
A section for transparency and accountability that records the association's activities.

- Monthly reports on faculty and association activities.
- Highlights of projects, events, meetings and initiatives.
- Updates from the FASSA Executive Council.
- A digital record of the association's progress and achievements.

### 📚 Course Materials & Academic Resources
One academic resource library for students across the faculty.

- Course materials sorted by department, level and course code.
- Lecture notes, past questions, practical and lab manuals, study guides and other academic documents.
- Easy searching and access.
- An organised digital archive of academic materials.

### 📜 FASSA Constitution
A digital home for the constitution of the Faculty of Science Students' Association.

- A readable, accessible copy of the constitution.
- Sections and articles laid out in order.
- Constitutional provisions you can search.
- Quick access to the rules, principles and governance framework of the association.

### 🔐 Student Authentication
A secure account system for personalised access to the platform.

- Student sign-up and sign-in.
- Secure authentication and account management.
- Access to the student features and resources that apply to each user.
- A base for more personalised faculty services later.

### 📞 Contact & Communication
A direct line between students and the association.

- Official contact details for FASSA.
- Contact details for the relevant faculty officers.
- A contact form for enquiries, feedback and suggestions.
- Accessible communication between students and faculty leadership.

---

## ✅ Current Implementation Status

Status is based on the code currently in this repository. **Complete** means the front-end flow exists and works with the bundled sample data; it does not mean the feature is production-ready. Most content is placeholder data, and Supabase-backed behavior requires project configuration.

| Area | Status | What is implemented / what remains |
|---|---|---|
| Routes, shared layout and navigation | **Complete (frontend shell)** | Public routes, shared header/footer, mobile drawer, page layout and not-found page are present. |
| Home and faculty updates | **Partial** | Home sections display announcements, events, leadership highlights and reports. The bundled records are samples; publishing and content management are not available. |
| Faculty and department leadership, SRC, governance | **Partial** | Directory, filters/navigation and governance pages are present. Records are sample data or read from Supabase; there is no editor for maintaining them. |
| Academic timetable | **Partial** | Department, level and semester filters, timetable display and print action exist. Official timetable data and an editing workflow are still needed. |
| Course materials | **Partial** | Search, filters and download controls exist. Sample materials have no files; there is no frontend upload or materials-management workflow. |
| Monthly reports | **Partial** | Report list and detail pages are present. Report content is sample data and there is no authoring or publishing interface. |
| Constitution | **Partial** | Reading, search/highlighting and print actions are present. The displayed constitution is explicitly a template and must be replaced with the ratified text. |
| Student contact form | **Partial** | The form validates and stores messages in Supabase, then sends a notification to the FASSA contact inbox through the API and Resend. There is no message-management interface. |
| Student sign-up, sign-in and account | **Partial** | The frontend now calls the Fastify auth API, which delegates credentials to Supabase Auth; `/api/auth/me` verifies bearer tokens. Sessions still use the browser Supabase client, and the protected account page provides basic profile display. |
| Admin dashboard and content management | **Not implemented** | No admin routes, dashboard UI, role management, provisioning flow or CRUD screens are present. |

**Scope discrepancy to resolve before redesign:** the current pages, data and constitution describe the **Faculty of Science**, while the supplied FASSA design prompt describes the **Faculty of Agriculture**. The General, Backend and Admin Dashboard PRDs referenced by that prompt are also not present in the repository. Confirm the association identity and provide those requirements before implementing the redesign or admin work.

---

## 🧭 Frontend Work Remaining

Recommended order:

1. **Confirm product identity and requirements.** Decide whether this remains the Faculty of Science site or becomes a Faculty of Agriculture site. Review the General, Backend and Admin Dashboard PRDs before committing to content or admin behavior.
2. **Apply the approved visual system.** The current implementation uses the Science blue/yellow palette and existing typography in `src/index.css` and `tailwind.config.ts`. If the Agriculture direction is approved, update shared tokens and components consistently rather than styling pages independently.
3. **Replace sample and template content.** Supply verified leadership contacts, announcements, timetable entries, course files, reports, contact details and the ratified constitution. Relevant sample data lives under `src/data/`.
4. **Build the admin-facing frontend after its authorization contract is defined.** Add admin navigation, protected screens and focused management flows for approved content types, including upload progress, validation, confirmation and error states. The maximum of eight developer-provisioned administrators must be enforced by the backend/database—not by frontend checks.
5. **Finish and verify existing student flows.** Test configured and unconfigured Supabase states, sign-up/sign-in errors, account/profile behavior, contact submission, signed downloads, and empty/error/loading states using real records.
6. **Complete responsive and accessibility QA.** Validate all routes at mobile, tablet and desktop breakpoints; check keyboard/focus behavior, menu dismissal, form labels, contrast and long-content wrapping.
7. **Strengthen frontend quality checks.** Expand end-to-end tests for the feature flows and responsive layouts, run them with the required Playwright browser installed, and monitor production bundle sizes as features are added. Page routes are lazy-loaded to keep the initial JavaScript bundle smaller.

---

## 🎨 Design System

The visual identity comes from the **Faculty of Science Students' Association logo**. The platform uses its deep science blue, sunburst yellow, academic-cap red and white. The **University of Ibadan crest** appears only in some places: the footer, the About/Governance page, the constitution header and official documents or reports. It is never the main brand mark.

### Brand colours

| Token | Hex | Source in logo | Usage |
|---|---|---|---|
| `primary` – Science Blue | `#0B1F8C` | Outer ring and lettering | Navbar, headings, primary buttons, links |
| `primary-dark` – Midnight Blue | `#06124F` | Deepest ring shade | Footer, hero overlays, hover state for primary |
| `secondary` – Sunburst Yellow | `#F5D90A` | Rising-sun rays | Highlights, active nav item, badges, call-to-action accents |
| `accent` – Cap Red | `#E3141B` | Graduation cap | Sparingly: alerts, "New" tags, key announcements |
| `background` – White | `#FFFFFF` | Inner field | Page background |
| `surface` – Mist | `#F4F6FB` | — | Cards, section backgrounds |
| `foreground` – Ink | `#0F172A` | — | Body text |
| `muted` – Slate | `#64748B` | — | Secondary text, captions |

**UI crest colours (secondary use only).** Use these only next to the UI crest: Crest Blue `#0055A0`, Crest Gold `#D4C04A` and Black `#000000`.

### Usage rules

- **Proportions:** About 60% white or surface, 30% Science Blue and 10% yellow and red accents. Red is the rarest colour.
- **Contrast:** Yellow never carries text on white. Put Science Blue or Midnight Blue text on yellow, or use yellow on blue. White on `#0B1F8C` passes WCAG AAA.
- **Motif:** The sunburst rays make a good subtle background pattern for hero sections and empty states.
- **Logos:** The FASSA logo goes in the navbar and on the auth pages. The UI crest goes in the footer and on official pages only.
- **Typography:** Use a clean sans-serif such as *Inter* or *Plus Jakarta Sans* for body text. A bolder geometric face such as *Poppins* or *Outfit* works for headings.
- **Radius & shadow:** Rounded corners (`0.75rem`) and soft shadows tinted with Science Blue.

The tokens are set up as Shadcn UI CSS variables in [`src/index.css`](./src/index.css), so all Shadcn components use the faculty colours automatically.

---

## 🛠 Tech Stack

FASSA Space puts accessibility, performance, maintainability and a modern student experience first.

| Category | Technology |
|---|---|
| Frontend Framework | React + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS + Shadcn UI |
| Backend & Authentication | Fastify API + Supabase Auth |
| Database | PostgreSQL |
| State Management | TanStack Query |
| UI Components | Shadcn UI |
| Animations | Framer Motion |
| File Storage | Supabase Storage |
| Testing | Playwright |
| Package Manager | npm workspaces |

---

## 📂 Project Architecture

```
apps/
├── web/               # Existing React + Vite + TypeScript frontend
│   └── src/           # Pages, shared UI, hooks and Supabase browser client
└── api/               # Fastify + TypeScript backend API
    └── src/modules/   # Feature-oriented API modules (auth initially)
packages/
└── shared/            # Shared validation schemas and transport types
supabase/
└── schema.sql         # Existing database schema and RLS policies
```

---

## 🏁 Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm
- A Supabase project for authentication, database and storage

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/fssa-space.git
   cd fssa-space
   ```

2. **Install dependencies** from the repository root

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `apps/web/.env.example` to `apps/web/.env.local` and `apps/api/.env.example` to
   `apps/api/.env`. Add the same Supabase project URL and anon key to both files. The anon key is
   intended for client use; never put a Supabase service-role key in the frontend. For contact
   notifications, set `RESEND_API_KEY` and a Resend-verified `RESEND_FROM_EMAIL` in `apps/api/.env`.
   `CONTACT_EMAIL_TO` defaults to the official FASSA help inbox.

4. **Start the applications** in separate terminals from the repository root

   ```bash
   npm run dev:api
   npm run dev:web
   ```

   The frontend runs at `http://localhost:5173` and proxies `/api` requests to the API on port `3001`.

The API provides rate-limited sign-up, sign-in and contact-notification endpoints, plus a
token-verified current-user endpoint. Supabase remains responsible for credentials, sessions and
authentication emails (configured through its SMTP settings); Resend sends contact-form
notifications from the backend API.

### Vercel deployment

Import the GitHub repository as a single Vercel project and keep the project root at the repository
root. `vercel.json` builds the workspaces, serves `apps/web/dist`, routes SPA paths to the frontend,
and sends `/api/*` requests to the Fastify function.

Add these environment variables in the Vercel project settings for the required environments:

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the frontend.
- `SUPABASE_URL` and `SUPABASE_ANON_KEY` for the API function.
- `RESEND_API_KEY` and a verified `RESEND_FROM_EMAIL` to enable contact notifications.
- `CONTACT_EMAIL_TO` is optional and defaults to the FASSA help inbox.

Vercel supplies `VERCEL_URL`, which the API uses as its CORS origin unless `WEB_ORIGIN` is set
explicitly. Never commit `.env` files or paste secrets into source files.

### Data & Supabase

- **Without Supabase:** the site runs on sample data in `apps/web/src/data/`. Sign-up and sign-in are disabled, and contact messages are not persisted.
- **With Supabase:** run `supabase/schema.sql` in the Supabase SQL editor. It creates the tables, row-level security policies, the student profile trigger and the private `course-materials` storage bucket. Configure `apps/web/.env.local` and `apps/api/.env` using their examples; the web and API need the same Supabase project URL and anon key.
- **Email:** configure Supabase Auth's custom SMTP with Resend for verification and password-reset emails. For contact-form notifications, the API needs its own `RESEND_API_KEY` and verified `RESEND_FROM_EMAIL`; notifications go to `fassauihelp@gmail.com`.
- **Course files:** upload them to the `course-materials` bucket and set each row's `file_path` to the file's path in the bucket. Only signed-in students can download them.
- **Before launch:** replace the placeholder names in `apps/web/src/data/leadership.ts` and the template constitution in `apps/web/src/data/constitution.ts`. Confirm any additional official contact details before adding them.

---

## 🧪 Testing

The project uses **Playwright** for end-to-end tests of the main user journeys and interface features.

Tests may cover:

- Navigation and responsive layouts.
- Sign-up and sign-in flows.
- Access to the leadership directory.
- Navigation of timetables and course materials.
- Contact form interactions.
- The core faculty information pages.

Run API unit tests and frontend end-to-end tests from the repository root:

```bash
npm run test:api
npm run test:e2e
```

The Playwright browser binaries must be installed for the end-to-end suite.

---

## 🤝 Contributing

Contributions are welcome from students, developers, designers and anyone in the FASSA community.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Commit your work.
5. Push your branch.
6. Open a Pull Request.

Please keep to the [FASSA design system](#-design-system) and put accessibility, clarity and the needs of students first.

---

## 📜 License

This project is released under the MIT License, unless the project maintainers say otherwise.

---

<p align="center">
  <strong>Built for the Faculty of Science, University of Ibadan.</strong><br/>
  Connecting science students. Strengthening representation. Preserving the FASSA legacy.
</p>
