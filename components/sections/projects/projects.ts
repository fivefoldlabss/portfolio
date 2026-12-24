export interface Project {
  number: string;
  name: string;
  category: string;
  image: string;
  imageAspectRatio?: "16/9" | "16/10";
  href: string;
}

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Aurelle Hotel",
    category: "Website",
    image: "/portfolio/portfolio-01.webp",
    href: "https://fivefoldlabs-hotel-1.vercel.app/",
  },
  {
    number: "02",
    name: "Vatra Restaurant",
    category: "Website",
    image: "/portfolio/portfolio-02.webp",
    href: "https://vatra-restaurant-seven.vercel.app/",
  },
  {
    number: "03",
    name: "Pietra Pizza",
    category: "Website",
    image: "/portfolio/portfolio-03.webp",
    imageAspectRatio: "16/9",
    href: "https://pietra-pizza.vercel.app/",
  },
  {
    number: "04",
    name: "Marrow Cup",
    category: "Website",
    image: "/portfolio/portfolio-04.webp",
    href: "https://marrowcup.vercel.app/",
  },
  {
    number: "05",
    name: "Delhi Amber",
    category: "Website",
    image: "/portfolio/portfolio-05.webp",
    href: "https://delhi-amber.vercel.app/",
  },
];
