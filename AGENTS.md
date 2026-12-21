# Five Folds — Project Documentation

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/) (`motion/react`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: `clsx` + `tailwind-merge` via `cn()` in `lib/utils.ts`
- **Package Manager**: [Bun](https://bun.sh/)

## Project Structure

```text
app/
  actions/
    contact.ts          # Server action for contact form validation/submission
  globals.css           # Tailwind v4 import and theme tokens
  layout.tsx            # Root layout (fonts, metadata, navbar)
  page.tsx              # Home page composition

components/
  layout/
    navbar.tsx          # Sticky top navigation
    footer.tsx          # Site footer
  sections/
    hero.tsx            # Hero section with scroll animation
    process.tsx         # Process/workflow section
    contact/
      index.tsx         # Contact section wrapper
      contact-form.tsx  # Client contact form with server action state
    why-us/
      index.tsx         # "Why Us" bento section
      bento-card.tsx    # Bento card container
      bento-button.tsx  # Small button used in bento cards
      chip-list.tsx     # Interactive chip list
      team-buttons.tsx  # Interactive team CTA buttons
  ui/
    button.tsx          # Shared button styles/component
    container.tsx       # Max-width page container
    heading.tsx         # Heading primitive
    subheading.tsx      # Subheading primitive
    logo.tsx            # Brand logo SVG

lib/
  utils.ts              # cn() class merge helper

public/                 # Static images/assets
```

## Notes

- The home page is composed from section components in `app/page.tsx`.
- Shared visual primitives live in `components/ui`.
- Section-specific components are colocated under `components/sections`.
- The contact form posts to the `submitContactForm` server action in `app/actions/contact.ts`.
- If `RESEND_API_KEY` is not configured, the contact action falls back to a mailto flow (and logs submissions in development).
