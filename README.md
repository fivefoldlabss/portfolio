# Five Folds

**Five Folds** is an independent creative digital studio and web application built with modern web technologies, featuring clean design, smooth animations, and seamless light/dark theme support.

---

## Tech Stack

- **Framework**: [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19.3.1](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes) (Light, Dark, and System modes)
- **Class Merging**: `clsx` & `tailwind-merge` (via `cn` utility)
- **Package Manager**: [Bun](https://bun.sh/) / [npm](https://www.npmjs.com/)

---

## Project Structure

```text
├── app/
│   ├── globals.css        # Global CSS with Tailwind v4 imports & theme variables
│   ├── layout.tsx         # Root layout with ThemeProvider & Navbar integration
│   └── page.tsx           # Home page with sections (Hero, Process, About, etc.)
├── components/
│   ├── about.tsx          # About studio section with grid cards
│   ├── button.tsx         # Reusable Button component (primary & secondary variants)
│   ├── card.tsx           # Reusable Card component with image support & hover effects
│   ├── hero.tsx           # Hero section with animations and CTAs
│   ├── logo.tsx           # Logo and LogoIcon SVG components with dark/light mode fill
│   ├── navbar.tsx         # Sticky navigation bar with anchor links & CTA
│   ├── process.tsx        # Process section highlighting key workflow cards
│   └── theme-switcher.tsx # Animated Sun/Moon theme toggle button
├── lib/
│   └── utils.ts           # Class merging helper (`cn`)
├── AGENTS.md              # Project technical documentation
└── package.json           # Dependencies and scripts
```

---

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
# or
bun install

npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

---

## Build & Production

To create an optimized production build:

```bash
npm run build
npm run start
```
