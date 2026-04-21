# Skill Guru Landing Page

I put together this landing page for Skill Guru Foundation, a tuition-free school that helps young women (and others) pick up real skills like web development, design, and business basics. It's all about building confidence and opening doors through hands-on learning.

## Features
- Clean, eye-catching hero section with smooth animations and stats
- About section highlighting the mission, mentors, and 25+ years of experience
- Featured courses showcase with ratings, student counts, and durations
- Fully responsive design that works great on mobile and desktop
- Modern navbar, CTA, and footer for complete landing flow
- Reusable UI components from shadcn/ui for consistency

## Tech Stack
- React 18 with TypeScript
- Vite for super fast dev server and builds
- Tailwind CSS for styling (with custom config and animations)
- shadcn/ui components + Radix primitives
- lucide-react icons
- React Router for basic routing (home + 404)
- TanStack Query for data fetching
- Fonts: Inter and Plus Jakarta Sans from Google Fonts

## Project Structure
```
skill-guru-landing-main/
├── public/           Static assets like favicon.ico
├── src/
│   ├── assets/       Images (hero-woman.png, about-woman.png)
│   ├── components/
│   │   ├── landing/  Main page sections (Navbar, Hero, About, Courses, Stats, CTA, Footer)
│   │   └── ui/       shadcn/ui components (Button, Card, etc.)
│   ├── hooks/        Custom hooks (use-mobile, use-toast)
│   ├── lib/          Utils like cn() for class merging
│   ├── pages/        Route pages (Index.tsx, NotFound.tsx)
│   ├── App.tsx       App root with providers and router
│   └── main.tsx      Entry point
├── package.json      Dependencies and scripts
├── vite.config.ts    Vite config (port 8080, aliases)
├── tailwind.config.ts PostCSS config
└── tsconfig.json     TypeScript setup
```

## Getting Started
Clone the repo and run locally in a few steps:

1. Install dependencies:
   ```
   npm install
   ```

2. Start the dev server:
   ```
   npm run dev
   ```
   Open http://localhost:8080 in your browser.

Other useful scripts:
- `npm run build` – Production build
- `npm run preview` – Preview the build
- `npm run lint` – Check code with ESLint
- `npm test` – Run Vitest tests

## Notes
This project keeps things simple and focused: clean UI with Tailwind, fully responsive across devices (mobile-first), and easy to tweak/extend. Uses shadcn/ui for pro-looking components without bloat. No fancy backend – just a solid frontend landing page ready to hook up to whatever.

