import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function CaseSequence({ label, steps }) {
  const [active, setActive] = useState(0)
  const panel = useRef(null)
  const inView = useInView(panel, { once: true, amount: 0.25 })
  const { image, alt, caption, title, detail } = steps[active]

  return (
    <div className="case-sequence" ref={panel} data-entered={inView}>
      <div className="case-controls" role="group" aria-label={label}>
        {steps.map(({ name, icon: Icon }, index) => (
          <button key={name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            <Icon size={18} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={active} className="case-panel">
          <figure className="case-figure">
            <img src={image} alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
          <div className="case-panel-copy">
            <h4>{title}</h4>
            <p>{detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
