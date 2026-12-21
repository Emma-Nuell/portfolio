import { motion } from 'framer-motion'

export default function TimelineEntry({ entry, index }) {
  return (
    <motion.li
      className="motion-reveal relative flex gap-6 md:gap-8"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.18) }}
    >
      {/* Dot on the timeline line */}
      <div className="absolute -left-8 md:-left-10 top-1.5 flex-shrink-0">
        <div
          className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center ${
            entry.isCurrent
              ? 'border-signal bg-signal/10'
              : 'border-copper/60 bg-copper/5'
          }`}
        >
          {entry.isCurrent && (
            <div className="w-2 h-2 rounded-full bg-signal motion-safe:animate-pulse" />
          )}
        </div>
      </div>

      {/* Text content */}
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-1">
          <span className="font-mono text-sm text-muted">{entry.year}</span>
          {entry.tag && (
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface text-muted uppercase tracking-wider">
              {entry.tag}
            </span>
          )}
        </div>

        <h3 className="font-display font-semibold text-lg text-paper">
          {entry.title}
          {entry.org && (
            <span className="text-copper font-normal"> — {entry.org}</span>
          )}
        </h3>

        <p className="font-body text-sm text-muted mt-1.5 max-w-xl leading-relaxed">
          {entry.description}
        </p>
      </div>
    </motion.li>
  )
}
