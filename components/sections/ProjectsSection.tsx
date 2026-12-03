import { PROJECTS } from "@/constants/content"
import ProjectCard from "@/components/ui/ProjectCard"

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center mb-5">
          <p className="eyebrow">SELECTED WORK</p>
          <h2 className="section-title">Across product & data</h2>
          <p className="section-subtitle">From full-stack applications to governed analytics pipelines and dashboards, these projects show the range of problems I like to solve.</p>
        </div>
        <div className="row g-4">
          {PROJECTS.map((project, index) => (
            <div key={index} className={project.featured ? "col-12" : "col-lg-4"}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
