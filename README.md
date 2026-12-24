# Five Folds

**Five Folds** is an independent creative digital studio of five developers. This repository is the studio's marketing site: a single Next.js App Router page with responsive sections, subtle motion, and a contact form.

---

## Tech Stack

- **Framework**: [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack)
- **UI**: [React 19.3.1](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (theme tokens in `app/globals.css`)
- **Animation**: [Motion](https://motion.dev/) (`motion/react`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: `clsx` + `tailwind-merge` via `cn()` in `lib/utils.ts`
- **Package Manager**: [Bun](https://bun.sh/) (`bun.lock` is the only lockfile)

---

## Getting Started

Install dependencies and start the development server:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

Create `.env.local` (see `.env.example`):

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

The contact form uses these EmailJS values. The separate server action in `app/actions/contact.ts` additionally reads `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.

---

## Scripts

| Command | Description |
| --- | --- |
| `bun dev` | Start the development server (Turbopack) |
| `bun run build` | Create a production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Run ESLint |
| `bunx tsc --noEmit` | Typecheck (no npm script) |

There is no test suite or CI configured.

---

## Project Structure

```text
app/
  layout.tsx             # Fonts, metadata, navbar
  page.tsx               # Home page composition
  globals.css            # Tailwind v4 import + theme tokens
  actions/contact.ts     # Server action (Resend/mailto)
components/
  layout/                # navbar.tsx, footer.tsx
  sections/              # hero, process, why-us, features, team, contact
  ui/                    # Shared primitives (Container, Heading, Subheading, Button, Reveal, Logo)
lib/
  utils.ts               # cn() class merge helper
  shadows.ts             # Shared elevation tokens
  motion.ts              # Shared reveal timing
  zodUtils.ts            # Contact form schema
public/                  # Images and static assets
```

---

## Notes

- Home sections: Hero → Process → Why Us → Features & Benefits → Team → Contact.
- The contact form is a client component that sends through EmailJS. The server action in `app/actions/contact.ts` is a separate Resend/mailto path and is not wired to the form.
- Shared elevation and motion settings live in `lib/shadows.ts` and `lib/motion.ts`.
- Agent-focused repository notes are in `AGENTS.md`.
