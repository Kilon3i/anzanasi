import { Mail, Linkedin } from 'lucide-react'
import Link from 'next/link'
import { CONTACT_EMAIL, CONTACT_PHONE } from '@/lib/contact'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Anzanasi</h3>
            <p className="text-foreground/70 text-sm">
              Building software solutions for modern businesses.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors">
                  Websites
                </a>
              </li>
              <li>
                <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors">
                  Web Applications
                </a>
              </li>
              <li>
                <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors">
                  Mobile Applications
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2 text-foreground/70 hover:text-blue-400 transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="text-sm text-foreground/70 transition-colors hover:text-blue-400"
              >
                {CONTACT_PHONE}
              </a>
              {/* <Link
                href="/contact"
                className="block text-sm text-foreground/70 transition-colors hover:text-blue-400"
              >
                Contact Us
              </Link> */}
              {/* <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/70 hover:text-blue-400 transition-colors text-sm"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a> */}
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">
            &copy; {currentYear} Anzanasi. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
