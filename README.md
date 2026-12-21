# Five Folds

**Five Folds** is an independent creative digital studio and web application built with modern web technologies, featuring clean design and smooth animations.

---

## Tech Stack

- **Framework**: [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19.3.1](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Class Merging**: `clsx` & `tailwind-merge` (via `cn` utility)
- **Package Manager**: [Bun](https://bun.sh/) / [npm](https://www.npmjs.com/)

---

## Project Structure

```text
├── app/
│   ├── globals.css        # Global CSS with Tailwind v4 imports & theme variables
│   ├── layout.tsx         # Root layout with Navbar integration
│   └── page.tsx           # Home page with sections (Hero, Process, Why Us, Contact)
├── components/
│   ├── button.tsx         # Reusable Button component (primary & secondary variants)
│   ├── card.tsx           # Reusable Card component with image/illustration support
│   ├── hero.tsx           # Hero section with animations and CTAs
│   ├── logo.tsx           # Logo and LogoIcon SVG components
│   ├── navbar.tsx         # Sticky navigation bar with anchor links & CTA
│   ├── process.tsx        # Process section highlighting key workflow cards
│   └── why-us.tsx         # Why Us section showcasing differentiators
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
