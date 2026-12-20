import type { Metadata } from "next";
import { Manrope, Istok_Web } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/provider/theme-provider";
import Navbar from "@/components/navbar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const istokWeb = Istok_Web({
  weight: ["400", "700"],
  variable: "--font-istok-web",
  subsets: ["latin"],
});

const getURL = () => {
  let url =
    process?.env?.NEXT_PUBLIC_SITE_URL ??
    process?.env?.VERCEL_URL ??
    'http://localhost:3000';
  url = url.startsWith('http') ? url : `https://${url}`;
  url = url.endsWith('/') ? url.slice(0, -1) : url;
  return url;
};

export const metadata: Metadata = {
  metadataBase: new URL(getURL()),
  title: "Five Folds - Independent Creative Digital Studio",
  description: "An independent creative digital studio of five developers. We craft custom, audience-focused web experiences that feel familiar, meaningful, and memorable.",
  openGraph: {
    title: "Five Folds - Independent Creative Digital Studio",
    description: "An independent creative digital studio of five developers. We craft custom, audience-focused web experiences that feel familiar, meaningful, and memorable.",
    images: [
      {
        url: "/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Five Folds Studio Showcase",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Five Folds - Independent Creative Digital Studio",
    description: "An independent creative digital studio of five developers. We craft custom, audience-focused web experiences that feel familiar, meaningful, and memorable.",
    images: ["/hero-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${istokWeb.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}