export interface Project {
  name: string;
  image: string;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Aurelle Hotel",
    image: "/portfolio/portfolio-01.webp",
    href: "https://fivefoldlabs-hotel-1.vercel.app/",
  },
  {
    name: "Vatra Restaurant",
    image: "/portfolio/portfolio-02.webp",
    href: "https://vatra-restaurant-seven.vercel.app/",
  },
  {
    name: "Pietra Pizza",
    image: "/portfolio/portfolio-03.webp",
    href: "https://pietra-pizza.vercel.app/",
  },
  {
    name: "Marrow Cup",
    image: "/portfolio/portfolio-04.webp",
    href: "https://marrowcup.vercel.app/",
  },
  {
    name: "Delhi Amber",
    image: "/portfolio/portfolio-05.webp",
    href: "https://delhi-amber.vercel.app/",
  },
];
