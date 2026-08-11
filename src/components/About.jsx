import { motion } from 'framer-motion'

/* ——————————————————————————————————————————————
   Two copy variants — toggle ACTIVE_MODE below.
   "portfolio" = default (purely portfolio-toned).
   "active"    = job-hunting tone.
   —————————————————————————————————————————————— */

const ABOUT_PORTFOLIO = [
   "I’m McPaul Okoye — a mechatronics engineering graduate from ABUAD (4.35 CGPA), and I build systems that cross the line between hardware and software. Over the last four years, I’ve worked from microcontroller firmware up to production web platforms, often in the same project.",
  "I think in terms of signal flow — inputs moving through a chain of decisions and coming out as something useful. The chain might run through an ESP32, a Node server, or a trained model, but the mindset doesn’t change.",
  "Right now, I’m looking for work that sits at the intersection of software, embedded systems, and AI — the kind of problem where the best answer isn’t purely digital.",
]

const ABOUT_ACTIVE = [
  "I’m McPaul Okoye — a mechatronics engineering graduate from ABUAD (4.35 CGPA), and I build systems that cross the line between hardware and software. Over the last four years, I’ve worked from microcontroller firmware up to production web platforms, often in the same project.",
  "I think in terms of signal flow — inputs moving through a chain of decisions and coming out as something useful. The chain might run through an ESP32, a Node server, or a trained model, but the mindset doesn’t change.",
  "Right now, I’m looking for work that sits at the intersection of software, embedded systems, and AI — the kind of problem where the best answer isn’t purely digital.",
];

// ★ Change this to 'active' for the job-hunting version
const ACTIVE_MODE = 'portfolio'

export default function About() {
  const paragraphs =
    ACTIVE_MODE === 'portfolio' ? ABOUT_PORTFOLIO : ABOUT_ACTIVE

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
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
            {paragraphs.map((text, i) => (
              <p
                key={i}
                className="font-body text-base md:text-lg text-paper/85 leading-relaxed mb-5 last:mb-0"
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
