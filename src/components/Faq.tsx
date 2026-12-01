import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { ChevronDown, MessageCircle } from 'lucide-react'

const faqs = [
  {
    q: 'How quickly can you respond to emergencies?',
    a: 'We offer 24/7 emergency plumbing services. Our team typically arrives within 60–90 minutes for urgent calls.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Yes. We provide free, upfront estimates for most residential and commercial plumbing jobs.',
  },
  {
    q: 'Are your technicians licensed and insured?',
    a: 'Absolutely. Every PlumbPro technician is fully licensed, insured, and background-checked.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve the Greater New York area and surrounding suburbs. Call us to confirm service at your address.',
  },
  {
    q: 'Do you work on weekends and holidays?',
    a: 'Yes. Plumbing issues don’t keep business hours — neither do we.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-14 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-900 mt-2 sm:mt-4 mb-4 sm:mb-6">
            Got Questions? <span className="text-brand-600">We’ve Got Answers!</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-600">
            Find quick answers to the most common plumbing questions or contact us for personalized help.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i
            return (
              <Reveal key={i} delay={i * 0.04}>
                <div className="rounded-xl sm:rounded-2xl border border-brand-100 bg-white/90 backdrop-blur-sm shadow-soft overflow-hidden transition-colors hover:border-brand-200">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 py-3 sm:px-6 sm:py-4 text-left text-brand-900 font-semibold hover:bg-brand-50 transition-colors"
                  >
                    <span className="text-sm sm:text-lg">{item.q}</span>
                    <ChevronDown className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-brand-600 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 text-xs sm:px-6 sm:pb-5 sm:text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-8 sm:mt-16 mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-4xl border border-brand-200/60 bg-brand-900 shadow-lift">
            <img
              src="/faq-help-bg.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-brand-950/60 via-brand-950/70 to-brand-950/60 sm:from-brand-950/30 sm:via-brand-950/60 sm:to-brand-950/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-4xl ring-1 ring-inset ring-white/15"
            />
            <div className="relative z-10 px-5 py-7 sm:px-12 sm:py-14 text-center">
              <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                Can’t find what you’re looking for?
              </h3>
              <p className="mt-2 sm:mt-3 max-w-md mx-auto text-xs sm:text-base text-brand-100/90 leading-relaxed">
                Our licensed plumbing specialists are available 24/7 for free estimates and personalized advice.
              </p>
              <div className="mt-5 sm:mt-7">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm font-semibold text-white shadow-glow ring-1 ring-white/25 hover:bg-brand-400 hover:-translate-y-0.5 transition-all"
                >
                  Still need help?
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}