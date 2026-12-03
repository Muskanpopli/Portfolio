import { Github, ExternalLink } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  highlights: string[]
  links: {
    code?: string
    video?: string
    live?: string
  }
  color: string
  category?: string
  featured?: boolean
  caseStudy?: {
    pipeline: string
    quality: string
    analytics: string
  }
}

export default function ProjectCard({ title, description, tech, highlights, links, color, category, featured, caseStudy }: ProjectCardProps) {
  return (
    <div className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className={`project-header bg-${color}`}>
        <div>{category && <p className="project-category">{category}</p>}<h5 className="project-title">{title}</h5></div>
      </div>
      <div className="project-body">
        <p className="project-description">{description}</p>

        {caseStudy && (
          <div className="project-case-study">
            <div><h6>Pipeline</h6><p>{caseStudy.pipeline}</p></div>
            <div><h6>Data quality</h6><p>{caseStudy.quality}</p></div>
            <div><h6>Analytics</h6><p>{caseStudy.analytics}</p></div>
          </div>
        )}

        <div className="project-highlights mb-3">
          {highlights.map((highlight, idx) => (
            <span key={idx} className="highlight-badge">
              {highlight}
            </span>
          ))}
        </div>

        <div className="project-tech mb-3">
          {tech.map((techItem, idx) => (
            <span key={idx} className="tech-badge">
              {techItem}
            </span>
          ))}
        </div>

        <div className="project-links">
          {links.code && (
            <a href={links.code} className="project-link" target="_blank" rel="noopener noreferrer" aria-label={`${title} source code`}>
              <Github size={16} />
              <span>Code</span>
            </a>
          )}
          {links.video && (
            <a href={links.video} className="project-link" target="_blank" rel="noopener noreferrer">
              Demo
            </a>
          )}
          {links.live && (
            <a href={links.live} className="project-link" target="_blank" rel="noopener noreferrer" aria-label={`${title} live site`}>
              <ExternalLink size={16} />
              <span>Live site</span>
            </a>
          )}
        </div>
      </div>
      {featured && (
        <>
          <span className="project-sticker project-sticker-star" aria-hidden="true">✦</span>
          <span className="project-sticker project-sticker-heart" aria-hidden="true">♡</span>
        </>
      )}
    </div>
  )
}
