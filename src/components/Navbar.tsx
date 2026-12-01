import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/85 shadow-[0_8px_30px_-18px_rgba(11,43,94,0.45)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 lg:px-8">
        <a href="#home" aria-label="PlumbPro home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="tel:+11234567890"
            className="hidden items-center gap-2 rounded-full border border-brand-100 bg-brand-50/70 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100 sm:flex"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            (123) 456-7890
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-brand-900 shadow-md shadow-amber-500/30 transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Get a Quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-brand-900 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-100 xl:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 pb-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-slate-100 py-3.5 text-[15px] font-medium text-slate-700 last:border-0"
                >
                  {link.label}
                  <span className="text-brand-400">→</span>
                </a>
              ))}
              <div className="flex gap-3 pt-4">
                <a
                  href="tel:+11234567890"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-brand-200 px-4 py-3 text-sm font-semibold text-brand-700"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
