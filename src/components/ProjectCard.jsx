import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % project.images.length)
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    )

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.05 }}
      className="group"
    >
      {/* ——— Metadata line ——— */}
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-sm text-muted">{project.year}</span>
        <span className="text-surface-hover">—</span>
        <span className="font-mono text-sm text-muted">{project.role}</span>
        {project.isLive && (
          <span className="signal-dot ml-1" title="Live project" />
        )}
      </div>

      {/* ——— Title + subtitle ——— */}
      <h3 className="font-display font-bold text-2xl md:text-3xl text-paper mb-1">
        {project.title}
      </h3>
      <p className="font-body text-lg text-copper/80 italic mb-8">
        {project.subtitle}
      </p>

      {/* ——— Image carousel ——— */}
      <div className="relative rounded-xl overflow-hidden bg-surface mb-10 aspect-16/10">
        <img
          src={project.images[currentImage]}
          alt={`${project.title} — screenshot ${currentImage + 1}`}
          className="w-full h-full object-contain bg-surface"
          loading="lazy"
        />

        {project.images.length > 1 && (
          <>
            {/* Prev / Next */}
            <button
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ink/60 backdrop-blur-sm flex items-center justify-center text-paper hover:bg-ink/80 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ink/60 backdrop-blur-sm flex items-center justify-center text-paper hover:bg-ink/80 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    i === currentImage
                      ? 'bg-copper scale-125'
                      : 'bg-paper/30 hover:bg-paper/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* ——— Case study: problem → approach → result ——— */}
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <h4 className="font-mono text-xs text-copper uppercase tracking-widest mb-3">
            Problem
          </h4>
          <p className="font-body text-sm text-paper/80 leading-relaxed">
            {project.problem}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-xs text-copper uppercase tracking-widest mb-3">
            Approach
          </h4>
          <p className="font-body text-sm text-paper/80 leading-relaxed">
            {project.approach}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-xs text-copper uppercase tracking-widest mb-3">
            Result
          </h4>
          <p className="font-body text-sm text-paper/80 leading-relaxed">
            {project.result}
          </p>
        </div>
      </div>

      {/* ——— Tech tags ——— */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-3 py-1 rounded-full bg-surface text-muted border border-surface hover:border-copper/30 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* ——— Links ——— */}
      <div className="flex gap-5">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-copper hover:text-copper-light transition-colors"
          >
            <ExternalLink size={15} />
            Visit Live
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-paper transition-colors"
          >
            <FaGithub size={15} />
            Source
          </a>
        )}
      </div>
    </motion.article>
  )
}
