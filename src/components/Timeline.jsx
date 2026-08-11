import { motion } from 'framer-motion'
import { timeline } from '../data/timeline'
import TimelineEntry from './TimelineEntry'

export default function Timeline() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-copper tracking-widest mb-3">
            ENGINEERING LOG
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-paper mb-16">
            Where I&rsquo;ve been
          </h2>
        </motion.div>

        {/* Timeline track */}
        <div className="relative pl-8 md:pl-10">
          {/* Vertical line */}
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-surface" />

          <div className="flex flex-col gap-12">
            {timeline.map((entry, index) => (
              <TimelineEntry key={index} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
