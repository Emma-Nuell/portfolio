import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { timeline } from '../data/timeline'
import TimelineEntry from './TimelineEntry'

export default function Timeline() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 75%'] })

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="story-work-title mb-10">Engineering log</h2>

        <div ref={timelineRef} className="relative pl-8 md:pl-10">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-copper/35" aria-hidden="true">
            <motion.span className="experience-trace block h-full origin-top bg-copper-light" style={{ scaleY: scrollYProgress }} />
          </div>
          <ol className="flex flex-col gap-10">
            {timeline.map((entry, index) => (
              <TimelineEntry key={entry.title} entry={entry} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
