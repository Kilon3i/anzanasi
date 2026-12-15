'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from 'next-themes'

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const sectionLink = (id: string, className: string, label: string) =>
    isHomePage ? (
      <button
        type="button"
        onClick={() => scrollToSection(id)}
        className={className}
      >
        {label}
      </button>
    ) : (
      <Link
        href={`/#${id}`}
        onClick={() => setMobileMenuOpen(false)}
        className={className}
      >
        {label}
      </Link>
    )

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            {sectionLink(
              'hero',
              'bg-gradient-to-r from-blue-700 to-teal-700 bg-clip-text text-2xl font-bold text-transparent dark:from-blue-400 dark:to-cyan-400',
              'Anzanasi',
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {sectionLink('about', 'text-foreground/70 hover:text-foreground transition-colors', 'About')}
            {sectionLink('services', 'text-foreground/70 hover:text-foreground transition-colors', 'Services')}
            {sectionLink('projects', 'text-foreground/70 hover:text-foreground transition-colors', 'Projects')}
            <Link href="/demos" className="text-foreground/70 transition-colors hover:text-foreground">Demos</Link>
            <Link href="/contact" className="text-foreground/70 hover:text-foreground transition-colors">
              <b>Contact Us</b>
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            {sectionLink('about', 'text-left px-2 py-2 text-foreground/70 hover:text-foreground transition-colors', 'About')}
            {sectionLink('services', 'text-left px-2 py-2 text-foreground/70 hover:text-foreground transition-colors', 'Services')}
            {sectionLink('projects', 'text-left px-2 py-2 text-foreground/70 hover:text-foreground transition-colors', 'Projects')}
            <Link href="/demos" onClick={() => setMobileMenuOpen(false)} className="px-2 py-2 text-foreground/70 transition-colors hover:text-foreground">Demos</Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-2 text-foreground/70 transition-colors hover:text-foreground"
            >
              Contact Us
            </Link>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white w-full mt-2">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Get in Touch
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
