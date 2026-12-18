import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { profile } from "@/constants/profile";
import { projectList } from "@/constants/projectList";

export default function ProjectSection() {
  return (
    <section
      id="project-section"
      aria-labelledby="projects-title"
      className="projects-section page-shell"
    >
      <div className="section-heading">
        <h2 id="projects-title">Featured projects</h2>
        <a
          className="text-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub aria-hidden="true" /> More on GitHub
        </a>
      </div>
      <div className="project-grid">
        {projectList.map((project) => (
          <article className="project-card" key={project.id}>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit site for ${project.title}`}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  placeholder="blur"
                  unoptimized
                />
              </div>
              <div className="project-caption">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-link">
                  Visit site <HiArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
