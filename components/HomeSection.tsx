import Image from "next/image";
import {
  HiArrowDown,
  HiArrowRight,
  HiCodeBracket,
  HiSquares2X2,
} from "react-icons/hi2";
import portrait from "@assets/image/profile-cutout.webp";
import { profile } from "@/constants/profile";
import { projectList } from "@/constants/projectList";

export default function HomeSection() {
  return (
    <section
      id="home-section"
      className="hero page-shell"
      aria-labelledby="hero-title"
    >
      <div className="hero-layout">
        <div className="hero-intro">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">
            I build full-stack web applications that automate business workflows.
          </p>
          <div className="hero-actions">
            <a className="action action-primary" href="#contact-section">
              Get in touch <HiArrowRight aria-hidden="true" />
            </a>
            <a className="action action-secondary" href="#project-section">
              View projects <HiSquares2X2 aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="portrait-stage">
          <div className="portrait-orbit" aria-hidden="true" />
          <Image
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            className="hero-portrait"
            priority
            unoptimized
          />
        </div>
      </div>

      <div className="hero-links">
        <a href="#project-section" className="hero-link">
          <HiSquares2X2 aria-hidden="true" className="hero-link-icon" />
          <span>
            <small>Featured work</small>
            <strong>{projectList.length} projects</strong>
          </span>
          <HiArrowDown aria-hidden="true" className="hero-link-arrow" />
        </a>
        <a href="#skill-section" className="hero-link">
          <HiCodeBracket aria-hidden="true" className="hero-link-icon" />
          <span>
            <small>Primary stack</small>
            <strong>React, Next.js, NestJS</strong>
          </span>
          <HiArrowDown aria-hidden="true" className="hero-link-arrow" />
        </a>
      </div>
    </section>
  );
}
