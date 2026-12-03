import { SKILLS } from "@/constants/content"
import SkillCard from "@/components/ui/SkillCard"

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="section-header text-center mb-5">
          <p className="eyebrow">TOOLS OF THE TRADE</p>
          <h2 className="section-title">My toolkit</h2>
          <p className="section-subtitle">Software engineering is my core focus, supported by full-stack development, data engineering, analytics, platform, and testing skills.</p>
        </div>
        <div className="row g-4">
          {Object.entries(SKILLS).map(([category, data], index) => (
            <div key={index} className="col-xl-3 col-md-6">
              <SkillCard category={category} data={data} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
