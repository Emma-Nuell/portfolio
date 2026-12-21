import AdditionalWork from './AdditionalWork'
import CartsyCaseStudy from './CartsyCaseStudy'
import CeresVeraCaseStudy from './CeresVeraCaseStudy'
import WheelchairCaseStudy from './WheelchairCaseStudy'

export default function Projects() {
  return (
    <section id="work" className="story-work">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="story-work-title">Selected work</h2>
        <nav className="work-index" aria-label="Selected projects">
          <a href="#project-cartsy">Cartsy</a>
          <a href="#project-wheelchair">Wheelchair</a>
          <a href="#project-ceresvera">CeresVera</a>
        </nav>
        <CartsyCaseStudy />
        <div className="flex flex-col gap-20 md:gap-28 pt-20 md:pt-28">
          <WheelchairCaseStudy />
          <CeresVeraCaseStudy />
          <AdditionalWork />
        </div>
      </div>
    </section>
  )
}
