import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Clock3, Phone, PlayCircle, ShieldCheck, Wallet } from 'lucide-react'
import PipeScene from './PipeScene'

const badges = [
  { Icon: Clock3, label: '24/7 Emergency' },
  { Icon: ShieldCheck, label: 'Licensed & Insured' },
  { Icon: Wallet, label: 'Upfront Pricing' },
  { Icon: BadgeCheck, label: '100% Satisfaction' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-20 sm:pt-28 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-white to-white" />
        <div className="absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-brand-300/40 blur-[110px] animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute -right-20 top-0 h-[30rem] w-[30rem] rounded-full bg-sky-300/35 blur-[120px] animate-[float-slow_11s_ease-in-out_infinite]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pb-12 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-24 lg:px-8">
        <div className="min-w-0 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200/70 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-700 shadow-sm backdrop-blur sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Fast · Reliable · Professional
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-4 text-[1.875rem] font-extrabold leading-[1.12] tracking-tight text-brand-950 sm:mt-5 sm:text-5xl lg:text-[4.1rem] lg:leading-[1.08]"
          >
            Expert Plumbing
            <br className="hidden sm:block" /> Solutions for a{' '}
            <span className="relative inline-block text-brand-600">
              Healthier Home
              <svg className="absolute -bottom-1 left-0 w-full sm:-bottom-1.5" height="10" viewBox="0 0 300 10" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8C60 3 140 1.5 298 5" stroke="#ffc93c" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-lg lg:mx-0"
          >
            From emergency repairs to complete installations, we provide trusted plumbing
            services for homes and businesses — done right the first time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-6 flex flex-col items-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3 lg:items-start"
          >
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-brand-950 shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
            </a>
            <a
              href="#process"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-200 bg-white/70 px-5 py-3 text-sm font-semibold text-brand-900 backdrop-blur transition-colors hover:border-brand-300 hover:bg-white sm:w-auto sm:gap-2.5 sm:px-7 sm:py-4 sm:text-base"
            >
              <PlayCircle className="h-4 w-4 text-brand-600 sm:h-5 sm:w-5" />
              Watch Video
            </a>
          </motion.div>

          <motion.a
            href="tel:+11234567890"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex flex-col items-center gap-3 border-t border-brand-100 pt-5 text-xs sm:mt-8 sm:flex-row sm:gap-5 sm:pt-7 sm:text-sm lg:items-start lg:justify-start"
          >
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-brand-600 sm:h-4 sm:w-4" />
              <span className="text-slate-600">Emergency?</span>
              <span className="font-bold text-brand-900">Call</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-3">
              {badges.map(({ Icon, label }) => (
                <span key={label} className="flex items-center gap-1.5 font-medium text-slate-600">
                  <Icon className="h-3.5 w-3.5 text-brand-500 sm:h-4 sm:w-4" strokeWidth={2.2} />
                  {label}
                </span>
              ))}
            </div>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-white via-brand-50 to-brand-100 p-1.5 shadow-lift sm:max-w-lg sm:rounded-[2.5rem] sm:p-2">
            <PipeScene />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-2 left-2 flex items-center gap-2 rounded-xl border border-brand-100 bg-white/95 p-2 shadow-lift backdrop-blur sm:-bottom-4 sm:-left-6 sm:gap-3 sm:rounded-2xl sm:p-4"
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 sm:h-11 sm:w-11 sm:rounded-xl">
              <BadgeCheck className="h-4 w-4 text-emerald-600 sm:h-6 sm:w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-900 sm:text-[13px]">4.9/5 Rating</p>
              <p className="text-[10px] text-slate-500 sm:text-[11px]">1,200+ happy reviews</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute right-2 top-2 flex items-center gap-2 rounded-xl border border-amber-100 bg-white/95 p-2 shadow-lift backdrop-blur sm:-right-4 sm:top-6 sm:gap-2.5 sm:rounded-2xl sm:p-3.5"
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-amber-50 sm:h-10 sm:w-10 sm:rounded-xl">
              <Clock3 className="h-4 w-4 text-amber-600 sm:h-5 sm:w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-900 sm:text-[13px]">60 Min</p>
              <p className="text-[10px] text-slate-500 sm:text-[11px]">Avg. response time</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
