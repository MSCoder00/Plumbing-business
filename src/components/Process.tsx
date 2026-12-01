import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { Calendar, Truck, Wrench, Smile } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Calendar,
    title: 'Book Appointment',
    text: 'Call or book online in minutes.',
  },
  {
    number: '02',
    icon: Truck,
    title: 'We Arrive',
    text: 'Our expert arrives on time.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Solve the Problem',
    text: 'We fix it right, first time.',
  },
  {
    number: '04',
    icon: Smile,
    title: 'Enjoy Peace of Mind',
    text: 'Relax, it’s all covered.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-14 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-brand-900 mt-2 sm:mt-4 mb-4 sm:mb-6">
            Our Simple <span className="text-brand-600">4 Step Process</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-600">
            From booking to completion, we make plumbing service simple and stress-free.
          </p>
        </div>

        <div className="mt-8 sm:mt-16 lg:mt-20 relative grid grid-cols-4 gap-1.5 sm:gap-6 lg:gap-8">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              whileHover={{ y: -6 }}
              className="min-w-0 flex flex-col items-center gap-1 sm:gap-3 lg:gap-4 text-center"
            >
              <div className="relative flex h-8 w-8 sm:h-14 sm:w-14 lg:h-16 lg:w-16 items-center justify-center rounded-full border-2 sm:border-4 border-brand-100 bg-white shadow-soft shrink-0">
                <div className="absolute inset-0 rounded-full border-2 sm:border-4 border-dashed border-brand-200 animate-[pulse-ring_2s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
                <step.icon className="h-3.5 w-3.5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-brand-600 relative z-10" />
              </div>
              <span className="text-[8px] sm:text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.2em] text-brand-600">
                {step.number}
              </span>
              <h3 className="text-[9px] leading-tight sm:text-sm lg:text-lg font-bold text-brand-900">{step.title}</h3>
              <p className="text-[8px] leading-snug sm:text-xs lg:text-sm text-slate-500 hidden xs:block sm:block">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
