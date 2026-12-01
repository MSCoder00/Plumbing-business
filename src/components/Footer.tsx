import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import Logo from './Logo'

const quickLinks = ['Home', 'About Us', 'Services', 'Projects', 'Contact Us']
const ourServices = ['Leak Detection', 'Drain Cleaning', 'Pipe Repair', 'Water Heater Repair', 'Toilet Repair', 'Bathroom Remodeling']
const support = ['FAQ', 'Privacy Policy', 'Terms & Conditions', 'Sitemap', 'Blog']

const socials = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Youtube, label: 'YouTube' },
]

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[8.5px] sm:text-[11px] md:text-[13px] font-bold uppercase tracking-wide text-white">{children}</h3>
}

function LinkList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 md:mt-3.5 space-y-1 md:space-y-1.5">
      {items.map((item) => (
        <li key={item}>
          <a href="#services" className="block text-[8.5px] leading-tight sm:text-[11px] sm:leading-4 md:text-[13px] md:leading-5 text-slate-400 transition-colors hover:text-brand-300">
            {item}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-3 pb-6 pt-10 sm:px-6 sm:pb-7 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-[0.82fr_1.04fr_0.94fr_1.2fr] gap-x-1.5 gap-y-6 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-7 md:grid-cols-5 md:gap-7 lg:gap-x-10">
          <div className="col-span-4 md:col-span-1 min-w-0">
            <Logo inverted />
            <p className="mt-3.5 max-w-[19rem] text-[13px] leading-relaxed text-slate-400">
              Reliable plumbing solutions for all clients. Feel free home and business — available 24/7.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.07] text-slate-300 transition-colors hover:bg-brand-600 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <ColumnHeading>Quick Links</ColumnHeading>
            <LinkList items={quickLinks} />
          </div>

          <div className="min-w-0">
            <ColumnHeading>Our Services</ColumnHeading>
            <LinkList items={ourServices} />
          </div>

          <div className="min-w-0">
            <ColumnHeading>Support</ColumnHeading>
            <LinkList items={support} />
          </div>

          <div className="min-w-0">
            <ColumnHeading>Contact Us</ColumnHeading>
            <ul className="mt-2 md:mt-3.5 space-y-1.5 md:space-y-2.5 text-[8.5px] leading-tight sm:text-[11px] sm:leading-4 md:text-[13px] md:leading-5 text-slate-400">
              <li className="flex gap-1 sm:gap-2 md:gap-2.5">
                <MapPin className="mt-0.5 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 shrink-0 text-brand-400" strokeWidth={2} />
                <span className="min-w-0">123 Plumbing Street, New York, NY 10001</span>
              </li>
              <li className="flex gap-1 sm:gap-2 md:gap-2.5">
                <Phone className="mt-0.5 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 shrink-0 text-brand-400" strokeWidth={2} />
                <a href="tel:+11234567890" className="min-w-0 transition-colors hover:text-brand-300">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex gap-1 sm:gap-2 md:gap-2.5">
                <Mail className="mt-0.5 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 shrink-0 text-brand-400" strokeWidth={2} />
                <a href="mailto:info@plumbpro.com" className="min-w-0 break-words transition-colors hover:text-brand-300">
                  info@plumbpro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 md:mt-11 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[11px] md:text-[12px] text-slate-400 sm:flex-row">
          <p>© {year} PlumbPro Plumbing Solutions. All rights reserved.</p>
          <div className="flex items-center gap-2.5">
            <a href="#" className="transition-colors hover:text-brand-300">Privacy Policy</a>
            <span className="text-slate-600">|</span>
            <a href="#" className="transition-colors hover:text-brand-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
