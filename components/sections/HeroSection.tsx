"use client"
import { Mail, ArrowDownRight, ArrowUpRight, Braces, Layers3, Sparkles } from "lucide-react"
import { scrollToSection } from "@/utils/navigation"
import { HERO_ROLES } from "@/constants/content"
import TypingAnimation from "@/components/ui/TypingAnimation"

export default function HeroSection() {
  return (
    <section id="home" className="hero-section d-flex align-items-center">
      <div className="hero-bg" />
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <p className="eyebrow"><span className="availability-dot" /> SOFTWARE ENGINEER · HEALTHCARE TECH</p>
          <h1 className="hero-title">I build thoughtful<br /><span className="text-gradient">software that works.</span></h1>
          <div className="hero-subtitle"><TypingAnimation roles={HERO_ROLES} /></div>
          <p className="hero-description">I’m Muskan, a software engineer at PractiteDilly. I build full-stack product experiences across patient workflows, real-time communication, payments, and AI-assisted tools.</p>
          <div className="hero-buttons d-flex gap-3">
            <button className="btn btn-primary btn-lg" onClick={() => scrollToSection("contact")}><Mail size={17} /> Let’s talk</button>
            <button className="btn btn-outline-primary btn-lg" onClick={() => scrollToSection("experience")}>Explore my work <ArrowDownRight size={17} /></button>
          </div>
          <div className="hero-proof"><span>Currently at</span><strong>PractiteDilly</strong><i /> <span>Building tools for</span><strong>200+ dental offices</strong></div>
        </div>
        <div className="hero-side" aria-label="Areas of focus">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-focus-card focus-main"><span className="focus-icon"><Braces size={22} /></span><div><small>BUILD</small><strong>Full-stack products</strong></div><ArrowUpRight size={17} /></div>
          <div className="hero-focus-card focus-top"><span className="focus-icon focus-purple"><Layers3 size={20} /></span><div><small>CONNECT</small><strong>APIs · data · services</strong></div></div>
          <div className="hero-focus-card focus-bottom"><span className="focus-icon focus-orange"><Sparkles size={20} /></span><div><small>ADD INTELLIGENCE</small><strong>AI-assisted workflows</strong></div></div>
          <p className="hero-side-note">From the first patient interaction<br />to the last line of a reliable release.</p>
        </div>
      </div>
    </section>
  )
}
