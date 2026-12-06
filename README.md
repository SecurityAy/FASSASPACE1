# FASSA Space

FASSA Space is the digital platform of the Faculty of Science Students' Association (FASSA), University of Ibadan. This repository currently contains the frontend only; there is no API, database integration, authentication service, or file-storage service.

## Frontend preview

The React site includes pages for faculty updates, leadership, governance, timetables, course materials, reports, the constitution, and contact information. Content is bundled sample data and should be verified before publication.

Account forms are retained as UI previews but are disabled. The contact form validates and previews its content without sending or storing it. Course-material listings are sample entries and downloads are disabled.

## Tech stack

- React, Vite, and TypeScript
- Tailwind CSS
- TanStack Query for local sample-data presentation
- Playwright for end-to-end testing
- npm workspaces

## Project structure

```text
apps/
└── web/       # React + Vite frontend
```

## Getting started

Requirements: Node.js 20+ and npm.

Install dependencies from the repository root:

```bash
npm install
```

Start the development server:

```bash
npm run dev:web
```

The site runs at `http://localhost:5173`. No environment variables or external services are required.

## Build and checks

```bash
npm run typecheck
npm run build
npm run test:e2e
```

The Playwright browser binaries must be installed to run the end-to-end tests.

## Deployment

The app is configured for static SPA hosting on Vercel. Set the project output directory to `apps/web/dist`; no backend functions or environment variables are required.

## Content

Sample content lives in `apps/web/src/data/`. Replace placeholders only with verified FASSA information and approved documents.
