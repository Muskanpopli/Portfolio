import { Building2 } from "lucide-react"
import { EXPERIENCE } from "@/constants/content"

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding experience-section">
      <div className="container">
        <div className="section-header experience-heading">
          <p className="eyebrow">WHAT I’VE BEEN WORKING ON</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">Shipping useful software with a cross-functional team, from the interface to the underlying service.</p>
        </div>
        <article className="experience-card">
          <div className="experience-topline">
            <div className="company-mark"><Building2 size={23} /></div>
            <div className="experience-company"><h3>{EXPERIENCE.role}</h3><p>{EXPERIENCE.company}</p></div>
            <span className="experience-period">{EXPERIENCE.period}</span>
          </div>
          <p className="experience-intro">{EXPERIENCE.intro}</p>
          <div className="experience-highlights">
            {EXPERIENCE.highlights.map(({ icon: Icon, title, detail }) => (
              <div className="experience-highlight" key={title}>
                <span className="experience-icon"><Icon size={19} /></span>
                <div><h4>{title}</h4><p>{detail}</p></div>
              </div>
            ))}
          </div>
          <div className="experience-stack"><span>React</span><span>TypeScript</span><span>Spring Boot</span><span>MySQL</span><span>Pusher</span><span>Stripe</span><span>Twilio</span><span>Playwright</span></div>
        </article>
      </div>
    </section>
  )
}
