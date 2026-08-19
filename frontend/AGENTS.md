# Shila's Makeover & Academy — Frontend

## Running the Project

```bash
cd frontend
npm install        # install dependencies (first time only)
npm run dev        # start dev server at http://localhost:3000 (uses --webpack flag on Win32)
npm run build      # production build
npm run lint       # run ESLint
npx tsc --noEmit   # type-check
```

## Architecture Overview

```
frontend/
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── (site)/          # Public pages (route group, no URL prefix)
│   │   │   ├── page.tsx     # Home page
│   │   │   ├── layout.tsx   # Site layout (Navbar, Footer, WhatsApp)
│   │   │   ├── makeup/      # Makeup services
│   │   │   ├── beauty/      # Beauty services
│   │   │   ├── academy/     # Academy landing + [course] dynamic route
│   │   │   ├── gallery/     # Image gallery
│   │   │   ├── about/       # About the artist
│   │   │   ├── contact/     # Contact page
│   │   │   └── book/        # Booking flow
│   │   ├── admin/           # Admin dashboard (Phase 3)
│   │   ├── layout.tsx       # Root layout (fonts, metadata)
│   │   ├── globals.css      # Design system (colors, typography)
│   │   ├── loading.tsx      # Loading spinner
│   │   └── not-found.tsx    # 404 page
│   │
│   ├── components/
│   │   ├── ui/              # Reusable UI primitives
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Homepage + page sections
│   │   └── whatsapp/        # (planned) WhatsApp-specific components
│   │
│   ├── lib/
│   │   ├── site.ts          # Business config (contact, social, nav)
│   │   ├── data.ts          # Static data (services, courses, gallery)
│   │   ├── whatsapp.ts      # WhatsApp URL/message helpers
│   │   ├── utils.ts         # Utility functions (cn, etc.)
│   │   └── achievement-utils.ts  # Achievement type labels
│   │
│   └── types/
│       └── index.ts         # Shared TypeScript types
```

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **Next/Image** (optimized images)

## Design System

- **Colors**: Ivory (`#faf8f5`), Warm Cream (`#f5f0e6`), Black (`#0a0a0a`), Charcoal, Champagne Gold (`#d4af37`)
- **Typography**: Playfair Display (headings), Inter (body)
- **Philosophy**: Luxury beauty editorial — clean, premium, not generic.

## Data Flow

Currently uses static data from `src/lib/data.ts`. This will be replaced by API calls to the FastAPI backend in Phase 2–4. All data structures are typed and match the shared `@/types` definitions.

## WhatsApp Integration

WhatsApp is the primary conversion channel. The `src/lib/whatsapp.ts` utility generates context-aware pre-filled messages. All booking/enquiry CTAs redirect to WhatsApp.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values. See `.env.example` for details.

## Phased Development

- **Phase 1** (current): Frontend + design system
- **Phase 2**: Backend (FastAPI, PostgreSQL, models, API)
- **Phase 3**: Admin dashboard (auth, management)
- **Phase 4**: Frontend-backend integration
- **Phase 5**: Polish (a11y, SEO, performance)

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
