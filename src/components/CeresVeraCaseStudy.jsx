import { ArrowUpRight, BookOpen, Camera, ScanLine } from 'lucide-react'
import photo from '../assets/hackathon/photo-step.webp'
import analysis from '../assets/hackathon/analysis-step.webp'
import reference from '../assets/hackathon/reference-card.webp'
import CaseSequence from './CaseSequence'

const resultUrl = 'https://vc.abuad.edu.ng/prof-olarinde-calls-for-urgent-action-to-curb-brain-drain-as-abuad-deepens-partnership-with-interswitch/'

const steps = [
  {
    name: 'Photo',
    icon: Camera,
    title: 'Start with a leaf photo',
    detail: 'A farmer can start by photographing or uploading an image of a plant showing symptoms. The picture becomes the input to the classification workflow.',
    image: photo,
    alt: 'CeresVera prototype walkthrough card for taking or uploading a plant picture',
    caption: 'Photo step from the prototype walkthrough',
  },
  {
    name: 'Analysis',
    icon: ScanLine,
    title: 'Run image classification',
    detail: 'The app passes the photo to the model and presents its prediction in the interface. I helped connect the AI workflow to the frontend.',
    image: analysis,
    alt: 'CeresVera prototype walkthrough card for AI analysis',
    caption: 'Analysis step from the prototype walkthrough',
  },
  {
    name: 'Next step',
    icon: BookOpen,
    title: 'Give the result context',
    detail: 'A prediction is a starting point. The team added a crop, disease, and pest reference so users could look up more information from the same app.',
    image: reference,
    alt: 'CeresVera pest reference card with a description and a source note',
    caption: 'Example from the pest reference',
  },
]

export default function CeresVeraCaseStudy() {
  return (
    <article id="project-ceresvera" className="project-chapter ceres-chapter" aria-labelledby="ceres-title">
      <header className="chapter-intro">
        <p className="chapter-meta">Interswitch Discovery Series · ABUAD · 2026</p>
        <h3 id="ceres-title">CeresVera</h3>
        <p className="chapter-lede">
          Our team built a crop-health prototype that starts with a leaf photo and helps a farmer understand a possible cause.
        </p>
        <a className="chapter-link mt-2" href="https://ceresvera.onrender.com" target="_blank" rel="noopener noreferrer">
          Open the hackathon demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>
      <CaseSequence steps={steps} label="Walk through the CeresVera prototype" />
      <div className="chapter-notes">
        <div>
          <h4>My contribution</h4>
          <p>I worked on the React frontend and helped integrate the image-analysis workflow so the app could show the model’s prediction.</p>
        </div>
        <div>
          <h4>Third place at ABUAD</h4>
          <p>Team CeresVera placed third in the Interswitch Discovery Series proof-of-concept pitch.</p>
          <a className="chapter-link" href={resultUrl} target="_blank" rel="noopener noreferrer">
            ABUAD competition results <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
