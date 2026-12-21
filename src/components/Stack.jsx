import { motion } from 'framer-motion'
import { stack } from '../data/stack'

export default function Stack() {
  return (
    <section id="stack" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="motion-reveal"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-copper tracking-widest mb-3">
            TOOLS
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-paper mb-16">
            What I ship with
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stack.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
              className="motion-reveal p-6 rounded-xl bg-surface/40 border border-surface hover:border-surface-hover transition-colors"
            >
              <h3 className="font-display font-semibold text-base text-paper mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-3 py-1.5 rounded bg-ink text-muted border border-surface hover:border-copper/30 hover:text-paper transition-all duration-200 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
