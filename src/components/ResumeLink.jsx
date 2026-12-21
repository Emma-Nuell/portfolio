import { Download } from 'lucide-react'

export default function ResumeLink({ className }) {
  return (
    <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="McPaul-Okoye-CV.pdf" className={className}>
      Download CV <Download size={17} aria-hidden="true" />
    </a>
  )
}
