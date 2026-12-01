import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

export default function Cta() {
  return (
    <section id="contact" className="relative overflow-hidden py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-[300px] sm:min-h-[460px] lg:min-h-[540px] items-center overflow-hidden rounded-2xl sm:rounded-4xl border border-slate-900/10 bg-slate-950 p-6 sm:p-14 lg:p-20 shadow-lift text-white"
        >
          <img
            src="/cta-plumbing-bg.jpg"
            alt="Modern kitchen sink and brushed-steel plumbing faucet"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/70 to-slate-950/55 md:from-slate-950/85 md:via-slate-950/55 md:to-slate-950/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-4xl ring-1 ring-inset ring-white/15"
          />

          <div className="relative z-10 w-full max-w-xl text-center md:text-left">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 sm:mb-5">
              Need a Plumber Now?
            </h2>
            <p className="text-sm sm:text-lg text-slate-200 mb-6 sm:mb-9 leading-relaxed">
              Get fast, reliable, and professional plumbing services. We’re available 24/7 for all your plumbing needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3 sm:gap-4">
              <a
                href="tel:+11234567890"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 sm:px-7 sm:py-4 text-sm sm:text-lg font-bold text-brand-950 shadow-lg shadow-amber-500/25 hover:bg-amber-400 hover:-translate-y-0.5 transition-all"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </a>
              <a
                href="tel:+11234567890"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 sm:gap-2.5 rounded-xl border border-white/30 bg-white/10 px-5 py-3 sm:px-7 sm:py-4 text-sm sm:text-lg font-bold text-white hover:bg-white/20 transition-all backdrop-blur-md"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" strokeWidth={2.2} />
                (123) 456-7890
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}