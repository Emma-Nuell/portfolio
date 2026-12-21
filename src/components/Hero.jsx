import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Square } from 'lucide-react'
import glove from '../assets/wheelchair/glove.webp'
import wheelchair from '../assets/wheelchair/wheelchair-side.webp'
import ResumeLink from './ResumeLink'

const commands = {
  left: { label: 'Left', output: 'Wheelchair turns left', icon: ArrowLeft },
  stop: { label: 'Stop', output: 'Wheelchair stops', icon: Square },
  right: { label: 'Right', output: 'Wheelchair turns right', icon: ArrowRight },
}

export default function Hero() {
  const [signal, setSignal] = useState({ command: 'right', sequence: 0 })
  const OutputIcon = commands[signal.command].icon

  return (
    <section className="story-hero" id="hero" aria-labelledby="hero-title">
      <div className="story-hero-inner">
        <div className="story-hero-copy">
          <h1 className="story-hero-title" id="hero-title">
            I build systems<br className="hero-desktop-break" /> that turn signals<br className="hero-desktop-break" /> into <span>action.</span>
          </h1>
          <p className="story-hero-summary">
            I’m McPaul Okoye, a mechatronics engineer and full-stack developer.
            I built a wheelchair prototype that responds to hand gestures and a marketplace for campus businesses.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a className="story-button story-button-primary" href="#work">
              View work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <ResumeLink className="story-button story-button-secondary" />
          </div>
        </div>

        <figure className="signal-panel" aria-labelledby="signal-panel-title">
          <figcaption className="signal-panel-header">
            <span id="signal-panel-title">Gesture-controlled wheelchair</span>
            <span className="signal-panel-year">ABUAD · 2026</span>
          </figcaption>
          <div className="signal-pictures">
            <div className="signal-photo-frame">
              <img className="signal-photo signal-glove" src={glove} width="1200" height="904" alt="Wearable glove with a motion sensor, controller, and battery" fetchPriority="high" />
              <span className="signal-photo-caption">Glove input</span>
            </div>
            <div className="signal-photo-frame">
              <img className="signal-photo signal-wheelchair" src={wheelchair} width="405" height="720" alt="Side view of the wooden wheelchair prototype and its drive wheel" />
              <span className="signal-photo-caption">Motor output</span>
            </div>
          </div>

          <div className="signal-wire" aria-hidden="true">
            <span className="signal-terminal" />
            <span className="signal-wire-line"><span key={signal.sequence} /></span>
            <span className="signal-protocol">ESP-NOW</span>
            <span className="signal-wire-line"><span key={signal.sequence} /></span>
            <span className="signal-terminal signal-terminal-end" key={signal.sequence} />
          </div>

          <div className="signal-controls">
            <div className="signal-input">
              <span id="signal-controls-label">Try a steering command</span>
              <div role="group" aria-labelledby="signal-controls-label" className="signal-buttons">
                {Object.entries(commands).map(([command, { label }]) => (
                  <button
                    key={command}
                    type="button"
                    aria-pressed={signal.command === command}
                    onClick={() => setSignal(previous => ({ command, sequence: previous.sequence + 1 }))}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="signal-output" aria-live="polite">
              <span className="signal-output-icon" key={signal.sequence}><OutputIcon size={17} aria-hidden="true" /></span>
              <span>{commands[signal.command].output}</span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
