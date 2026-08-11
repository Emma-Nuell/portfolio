import { motion } from 'framer-motion'
import { Mail, FileDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const links = [
  {
    label: 'okoyemcpaul86@gmail.com',
    href: 'mailto:okoyemcpaul86@gmail.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mcpaul-okoye-8246a7419',
    icon: FaLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Emma-Nuell',
    icon: FaGithub,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-copper tracking-widest mb-3">
            CONTACT
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-paper mb-3">
            Let&rsquo;s talk
          </h2>
          <p className="font-body text-lg text-muted mb-12 max-w-xl leading-relaxed">
            Have a project in mind, a role that fits, or just want to say hello?
            I&rsquo;m always open to a good conversation.
          </p>

          {/* Contact links */}
          <div className="flex flex-col gap-5 mb-12">
            {links.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-4 w-fit"
                >
                  <span className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-muted group-hover:text-copper group-hover:bg-surface-hover transition-colors duration-200">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-sm text-paper group-hover:text-copper transition-colors duration-200">
                    {link.label}
                  </span>
                </a>
              )
            })}
          </div>

          {/* Résumé download */}
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-copper text-ink font-display font-semibold rounded-lg glow-copper hover:bg-copper-light transition-colors duration-200"
          >
            <FileDown size={18} />
            Download Résumé
          </a>
        </motion.div>
      </div>
    </section>
  )
}
