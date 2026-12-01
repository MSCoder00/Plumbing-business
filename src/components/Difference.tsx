import { motion } from 'framer-motion'
import { Clock, ShieldCheck, UserCheck, Wallet, ThumbsUp } from 'lucide-react'
import Reveal from './Reveal'

const pills = [
  { icon: Clock, label: '24/7', sub: 'Emergency Service' },
  { icon: ShieldCheck, label: 'Licensed', sub: '& Insured' },
  { icon: UserCheck, label: 'Experienced', sub: 'Technicians' },
  { icon: Wallet, label: 'Transparent', sub: 'Pricing' },
  { icon: ThumbsUp, label: '100%', sub: 'Satisfaction' },
]

export default function Difference() {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-14 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <div className="max-w-xl">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-brand-300">Why Choose Us</p>
              <h2 className="mt-2 sm:mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                The PlumbPro <span className="text-brand-300">Difference</span>
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-lg leading-relaxed text-brand-100/80">
                We go beyond the basics to deliver a plumbing experience you can count on — every time.
              </p>

              <div className="mt-7 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {pills.map((p, i) => (
                  <motion.div
                    key={p.sub}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 * i, duration: 0.5 }}
                    whileHover={{ y: -4 }}
                    className="rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4 backdrop-blur-sm transition-colors hover:border-brand-400/50 hover:bg-white/10"
                  >
                    <p.icon className="h-4 w-4 sm:h-5 sm:w-5 text-brand-300" strokeWidth={2} />
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-bold text-white">{p.label}</p>
                    <p className="text-[11px] sm:text-xs text-brand-200/70">{p.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="relative mx-auto max-w-xs sm:max-w-md">
              <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 rounded-3xl sm:rounded-[2.5rem] border border-brand-400/30" />
              <div className="overflow-hidden rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-brand-700 to-brand-800 ring-1 ring-white/10">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
                  alt="PlumbPro technician with toolbox"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-3 left-3 rounded-xl bg-white p-3 shadow-lift sm:-bottom-6 sm:-left-6 sm:rounded-2xl sm:p-4"
              >
                <p className="text-lg sm:text-2xl font-extrabold text-brand-900">4.9/5</p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">from 1,200+ reviews</p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
