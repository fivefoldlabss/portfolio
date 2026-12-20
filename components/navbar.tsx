import Link from "next/link"
import Logo from "@/components/logo"
import ThemeSwitcher from "@/components/theme-switcher"
import Button from "@/components/button"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center w-sm">
          <Logo />
        </div>

        {/* Middle: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          <Link href="#process" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Process
          </Link>
          <Link href="#why-us" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Why Us
          </Link>
          <Link href="#contact" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Contact
          </Link>
          <Link href="#about" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            About
          </Link>
        </nav>

        {/* Right: Theme Switcher & Contact Us Button */}
        <div className="flex items-center justify-end gap-4 w-sm">
          <ThemeSwitcher />
          <Link href="#contact">
            <Button variant="primary">Contact Us</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}