import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { BicepsFlexed, Droplets, Shovel, Toilet, Thermometer, Wrench } from 'lucide-react'

const services = [
  {
    icon: Droplets,
    title: 'Leak Detection',
    text: 'Find and fix hidden leaks before they cause damage.',
  },
  {
    icon: Wrench,
    title: 'Drain Cleaning',
    text: 'Fast & effective drain cleaning services.',
  },
  {
    icon: BicepsFlexed,
    title: 'Pipe Repair',
    text: 'Professional pipe repair for long-lasting results.',
  },
  {
    icon: Thermometer,
    title: 'Water Heater Repair',
    text: 'Get hot water back quickly and safely.',
  },
  {
    icon: Toilet,
    title: 'Toilet Repair',
    text: 'Fixing toilet issues, flushing problems & more.',
  },
  {
    icon: Shovel,
    title: 'Bathroom Remodeling',
    text: 'Upgrade your bathroom with expert plumbing.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-14 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-900 mt-2 sm:mt-4 mb-4 sm:mb-6">
            We Provide Complete <span className="text-brand-600">Plumbing Services</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-600">
            From small leaks to major installations, we handle it all with expertise and care.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((svc, i) => (
            <Reveal key={svc.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative flex flex-col rounded-2xl sm:rounded-3xl border border-brand-100 bg-white/90 backdrop-blur-sm p-4 sm:p-8 shadow-soft transition-all duration-300 hover:border-brand-300 hover:shadow-lift"
              >
                <div className="w-fit rounded-xl sm:rounded-2xl bg-brand-50 p-2.5 sm:p-4">
                  <svc.icon className="h-5 w-5 sm:h-6 sm:w-6 text-brand-600" />
                </div>
                <div className="mt-4 sm:mt-8">
                  <h3 className="text-base sm:text-xl font-semibold text-brand-900">{svc.title}</h3>
                  <p className="mt-1.5 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">{svc.text}</p>
                </div>
                <div className="mt-auto pt-3 sm:pt-4 flex items-center gap-2">
                  <span className="text-[12px] font-semibold text-brand-500 flex items-center gap-1">
                    Learn More
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
