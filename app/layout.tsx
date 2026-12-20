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

export const metadata: Metadata = {
  title: "Five Folds",
  description: "Five Folds application",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${istokWeb.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
