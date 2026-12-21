import { motion } from 'framer-motion'

// Set to 'active' to show the job-seeking copy.
const ACTIVE_MODE = 'portfolio'
const closing = {
  portfolio: 'My work spans campus commerce, embedded control, and applied AI. I’m interested in what happens when software has to work in the physical world.',
  active: 'I’m open to full-stack, embedded software, and applied AI roles where I can help take a system from prototype to real use.',
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="motion-reveal"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-copper tracking-widest mb-3">
            ABOUT
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-paper mb-10">
            The short version
          </h2>

          <div className="max-w-3xl">
            <p className="font-body text-base md:text-lg text-paper/85 leading-relaxed mb-5">
              I’m McPaul Okoye. I studied mechatronics engineering at ABUAD and graduated with a 4.35/5.0 CGPA.
              I’ve worked on microcontroller firmware, team AI projects, and web products from the first interface to deployment.
            </p>
            <p className="font-body text-base md:text-lg text-paper/85 leading-relaxed">{closing[ACTIVE_MODE]}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
