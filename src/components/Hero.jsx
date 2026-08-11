import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const SignalScene = lazy(() => import('./SignalScene'))

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Three.js canvas — background layer */}
      <div className="absolute inset-0 z-0 opacity-70">
        <Suspense fallback={<div className="w-full h-full bg-ink" />}>
          <SignalScene />
        </Suspense>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40">
        <motion.p
          className="font-mono text-sm text-copper tracking-widest mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          MECHATRONICS ENGINEER · FULL-STACK DEVELOPER
        </motion.p>

        <motion.h1
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-paper max-w-4xl leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          I build at the intersection of hardware, software, and AI.
        </motion.h1>

        <motion.p
          className="font-body text-lg md:text-xl text-muted mt-6 max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Real-world systems that sense, reason, and move. I handle the full chain from embedded to cloud, model to motion, so things work as one.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          <a
            href="#work"
            className="inline-flex items-center px-8 py-3.5 bg-copper text-ink font-display font-semibold rounded-lg glow-copper hover:bg-copper-light transition-colors duration-200"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3.5 border border-muted/40 text-paper font-display font-semibold rounded-lg hover:border-copper hover:text-copper transition-all duration-200"
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
