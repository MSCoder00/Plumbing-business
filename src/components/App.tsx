import { motion } from 'framer-motion'
import Navbar from './Navbar'
import Hero from './Hero'
import Services from './Services'
import About from './About'
import Process from './Process'
import Difference from './Difference'
import Faq from './Faq'
import Testimonials from './Testimonials'
import Cta from './Cta'
import Footer from './Footer'

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="min-h-screen overflow-x-clip bg-brand-50"
    >
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Process />
      <Difference />
      <Faq />
      <Testimonials />
      <Cta />
      <Footer />
    </motion.div>
  )
}
