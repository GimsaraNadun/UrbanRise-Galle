# UrbanRise Galle — Next.js + TypeScript + Tailwind CSS

A frontend migration of the original UrbanRise Galle website to the Next.js App Router. React is included through Next.js. Styling is implemented with Tailwind CSS v4.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Pages

- `/` — Home and simulated traffic heatmap
- `/local-issues` — Urban challenges and community-reported issues
- `/solutions` — Smart-city approach and commute calculator
- `/community-events` — Event categories, details and demo registration interaction
- `/feedback` — Searchable discussion forum with posts, replies and likes

## Important project notes

- The traffic heatmap uses simulated sample values. It is not connected to a live traffic API.
- Event cards retain the original 2025 sample dates and are not confirmed current events. Forum starter discussions are sample content based on the original frontend.
- Feedback posts and interactions are stored in the browser's localStorage only. No backend, database, authentication or server API is included.
- Event registration and calendar actions are frontend demo interactions and do not submit to an organisation.
- The original ZIP did not contain the referenced `images/` directory, so the migration uses Tailwind gradient illustrations instead of missing image files.

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons


## Page-wise folder structure

Each route keeps its page component (`page.tsx`) and page-specific Tailwind stylesheet (`tailwind.css`) together:

```text
app/
├── (home)/
│   ├── page.tsx       # Home route: /
│   └── tailwind.css      # Home page styles
├── local-issues/
│   ├── page.tsx       # /local-issues
│   └── tailwind.css
├── solutions/
│   ├── page.tsx       # /solutions
│   └── tailwind.css
├── community-events/
│   ├── page.tsx       # /community-events
│   └── tailwind.css
├── feedback/
│   ├── page.tsx       # /feedback
│   └── tailwind.css
├── globals.css        # Shared global styles and Tailwind import
└── layout.tsx
```

The `(home)` folder is a Next.js route group. Parentheses keep the Home page URL at `/` while giving it its own folder. Shared UI components remain in `components/`, and shared sample data remains in `lib/`.
