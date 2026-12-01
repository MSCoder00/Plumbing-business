import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah John',
    role: 'Homeowner',
    text: 'Excellent service! The plumber arrived on time, fixed the leak quickly, and was very professional.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
  {
    name: 'Michael Brown',
    role: 'Business Owner',
    text: 'Highly recommend PlumbPro! They were fast, friendly, and got the job done perfectly.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
  {
    name: 'Emily Davis',
    role: 'Homeowner',
    text: 'Great experience from start to finish. Very knowledgeable and fair pricing. Will definitely use them again.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
  },
]

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="h-full rounded-2xl sm:rounded-3xl border border-brand-100 bg-white/90 backdrop-blur-sm p-5 sm:p-8 shadow-soft transition-all duration-300 hover:shadow-lift flex flex-col"
    >
      {/* Quote mark */}
      <svg className="h-7 w-7 text-brand-200 mb-3 sm:mb-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
      </svg>
      <div className="flex items-center gap-1 text-amber-500 mb-3 sm:mb-4">
        {[...Array(t.stars)].map((_, s) => (
          <Star key={s} className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
        ))}
      </div>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 sm:mb-6 flex-1">
        "{t.text}"
      </p>
      <div className="flex items-center gap-3 mt-auto">
        <img
          className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-brand-100 object-cover shrink-0"
          src={t.avatar}
          alt={t.name}
          loading="lazy"
        />
        <div>
          <h3 className="text-sm font-bold text-brand-900">{t.name}</h3>
          <p className="text-xs text-slate-500">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, testimonials.length - 1))
    setCurrent(clamped)
    const el = scrollRef.current
    if (!el) return
    const card = el.children[clamped] as HTMLElement
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
    }
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = (el.children[0] as HTMLElement)?.offsetWidth ?? 1
    setCurrent(Math.round(el.scrollLeft / (cardWidth + 16)))
  }

  return (
    <section id="testimonials" className="py-14 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-900 mt-2 sm:mt-4 mb-4 sm:mb-6">
            What Our Customers Say
          </h2>
          <p className="text-sm sm:text-lg text-slate-600">
            Real feedback from real customers. Your satisfaction means everything to us.
          </p>
        </div>

        {/* ── Mobile: horizontal snap carousel ── */}
        <div className="mt-8 sm:hidden">
          {/* Arrow nav */}
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => scrollTo(current - 1)}
              disabled={current === 0}
              className="grid h-9 w-9 place-items-center rounded-full border border-brand-100 bg-white shadow-soft text-brand-600 transition hover:bg-brand-50 disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => scrollTo(current + 1)}
              disabled={current === testimonials.length - 1}
              className="grid h-9 w-9 place-items-center rounded-full border border-brand-100 bg-white shadow-soft text-brand-600 transition hover:bg-brand-50 disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Scroll track */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="snap-center shrink-0 w-[80vw] max-w-sm">
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                onClick={() => scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 bg-brand-500' : 'w-2 bg-brand-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ── Desktop: 3-column grid ── */}
        <div className="hidden sm:grid mt-16 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
