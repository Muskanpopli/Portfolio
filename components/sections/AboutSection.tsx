import { ABOUT_CARDS, PROFILE_DETAILS } from "@/constants/content"
import AboutCard from "@/components/ui/AboutCard"

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-header about-header">
          <div>
            <p className="eyebrow">WHY WORK WITH ME?</p>
            <h2 className="section-title">Thoughtful engineering,<br /><span className="text-gradient">end to end.</span></h2>
          </div>
          <div className="about-approach">
            <p className="eyebrow">MY ENGINEERING APPROACH</p>
            <p className="section-subtitle">Product thinking · full-stack engineering · data · applied AI</p>
          </div>
        </div>
        <div className="row g-4">
          {ABOUT_CARDS.map((card, index) => (
            <div key={index} className="col-xl-3 col-md-6">
              <AboutCard {...card} />
            </div>
          ))}
        </div>
        <div className="about-profile" aria-label="Education and recognition">
          {PROFILE_DETAILS.map(({ icon: Icon, label, detail }) => (
            <div className="about-profile-fact" key={label}>
              <Icon size={17} />
              <span><strong>{label}</strong>{detail && <small>{detail}</small>}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
