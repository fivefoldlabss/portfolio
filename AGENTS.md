# Five Folds — Project Technical Documentation

This document outlines the architecture, tech stack, components, and configuration details for the **Five Folds** project.

---

## Tech Stack

- **Framework**: [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19.3.1](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@import "tailwindcss"`, custom variant support)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes) (Supports Light, Dark, and System modes)
- **Class Merging**: `clsx` & `tailwind-merge` (via `cn` utility)
- **Package Manager**: [Bun](https://bun.sh/)

---

## Project Structure

```text
├── app/
│   ├── globals.css        # Global CSS with Tailwind v4 imports & theme variables
│   ├── layout.tsx         # Root layout with ThemeProvider & Navbar integration
│   └── page.tsx           # Home page with sections (Hero, Process, Why Us, About, Contact)
├── components/
│   ├── button.tsx         # Reusable Button component (primary & secondary variants)
│   ├── logo.tsx           # Logo and LogoIcon SVG components with dark/light mode fill
│   ├── navbar.tsx         # Sticky navigation bar with anchor links & CTA
│   └── theme-switcher.tsx # Animated Sun/Moon theme toggle button
├── lib/
│   └── utils.ts           # Class merging helper (`cn`)
├── package.json           # Dependencies and scripts
└── agents.md              # Project technical documentation (this file)
```

---

## Component Details

### 1. `Logo` & `LogoIcon` ([components/logo.tsx](components/logo.tsx))
- Renders the brand vector graphic using SVG.
- Automatically adjusts path fills (`fill-black dark:fill-white`) based on the active color theme.

### 2. `Navbar` ([components/navbar.tsx](components/navbar.tsx))
- Sticky header with background blur (`backdrop-blur-md`).
- **Left**: Brand logo (`Logo`).
- **Middle**: Navigation anchor links (`Process`, `Why Us`, `Contact`, `About`) with smooth hover state transitions (`hover:text-neutral-900 dark:hover:text-neutral-100`).
- **Right**: `ThemeSwitcher` and a primary `Button` for "Contact Us".

### 3. `ThemeSwitcher` ([components/theme-switcher.tsx](components/theme-switcher.tsx))
- Client component using `next-themes`.
- Smooth rotation and scaling transition between Sun and Moon icons when toggling themes.

### 4. `Button` ([components/button.tsx](components/button.tsx))
- Reusable component supporting `variant="primary"` and `variant="secondary"`.
- Utilizes `cn()` for merging custom class names and responsive variant styles.

---

## Styling & Theming

- **Tailwind v4 Setup**: Defined in [app/globals.css](app/globals.css) using CSS custom properties (`--background`, `--foreground`) and `@custom-variant dark`.
- **Hydration Safe**: `ThemeProvider` and client components use `suppressHydrationWarning` and mount checks to avoid SSR mismatches.
