import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { CheckCircle, Shield, User, Clock } from 'lucide-react'

const stats = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Happy Customers', value: '2500+' },
  { label: 'Projects Completed', value: '3500+' },
  { label: 'Emergency Service', value: '24/7' },
]

const trust = [
  { icon: Shield, title: 'Licensed & Insured', text: 'Fully qualified to work on your home or business.' },
  { icon: User, title: 'Experienced Technicians', text: 'Trained professionals with years of field experience.' },
  { icon: Clock, title: 'Fast & Reliable Service', text: 'We show up on time and finish the job right.' },
  { icon: CheckCircle, title: '100% Satisfaction Guaranteed', text: 'Your happiness means everything to us.' },
]

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-24 lg:py-36 relative overflow-hidden">
      {/* Decor */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[70%] rounded-full bg-brand-500 blur-[140px] opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-[60%] h-[60%] rounded-full bg-blue-600 blur-[120px] opacity-15 animate-[float_10s_ease-in-out_infinite]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative min-w-0 lg:block">
            <div className="relative mx-auto max-w-xs sm:max-w-md lg:max-w-none rounded-3xl sm:rounded-[2.5rem] bg-brand-50/50 p-2 sm:p-3 shadow-soft ring-1 ring-brand-100">
              <div className="overflow-hidden rounded-2xl sm:rounded-[2rem] bg-white shadow-lift">
                <img
                  src="/about-plumber-v2.webp"
                  alt="Professional Plumber"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              {/* Floating badge like the hero */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-4 shadow-lift border border-brand-50 hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-900">Certified Experts</p>
                    <p className="text-xs text-slate-500">Quality Guaranteed</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 space-y-6 sm:space-y-8"
          >
            <div>
              <SectionLabel>About Us</SectionLabel>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-900 mt-2 sm:mt-4 mb-4 sm:mb-6">
                Your Local Plumbing Experts You Can Trust
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                At PlumbPro, we're dedicated to providing high-quality plumbing services with honesty, integrity,
                and exceptional workmanship. Our goal is to keep your home or business running smoothly, 24/7.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {trust.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex-shrink-0 rounded-full bg-brand-50 p-1.5 sm:p-2">
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-brand-600" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-brand-900">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 sm:mt-20 border-t border-brand-100 pt-8 sm:pt-12 grid grid-cols-4 gap-3 sm:gap-8 lg:gap-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02 }}
              className="min-w-0 text-center"
            >
              <span className="text-[15px] sm:text-3xl lg:text-4xl font-extrabold text-brand-900 leading-none">{stat.value}</span>
              <p className="mt-1 sm:mt-2 text-[9px] leading-snug sm:text-xs lg:text-sm text-slate-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
