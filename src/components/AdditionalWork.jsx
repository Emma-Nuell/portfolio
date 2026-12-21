import { ArrowUpRight } from 'lucide-react'

const work = [
  {
    name: 'Santos storefront',
    description: 'I built the e-commerce storefront and backend using React, Node.js, and MongoDB.',
    url: 'https://santosthebrand.onrender.com',
    linkLabel: 'View storefront',
  },
  {
    name: 'NUESA, ABUAD',
    description: 'As technical committee lead, I led student developers and helped build and maintain the engineering association’s website.',
    url: 'https://nuesaabuad.ng',
    linkLabel: 'Visit NUESA ABUAD',
  },
  {
    name: 'Booking and voting platforms',
    description: 'I built dinner-booking tools for student events and contributed to an SRC voting platform.',
  },
]

export default function AdditionalWork() {
  return (
    <section id="project-freelance" className="additional-work" aria-labelledby="additional-work-title">
      <h3 id="additional-work-title">More work</h3>
      <ul>
        {work.map(({ name, description, url, linkLabel }) => (
          <li key={name}>
            <h4>{name}</h4>
            <p>{description}</p>
            {url && (
              <a className="chapter-link" href={url} target="_blank" rel="noopener noreferrer">
                {linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
