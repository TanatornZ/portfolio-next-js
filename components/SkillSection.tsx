import {
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from "react-icons/si";

const skillRatings = [
  { name: "JavaScript", level: 90, Icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", level: 85, Icon: SiTypescript, color: "#64b5f6" },
  { name: "React", level: 85, Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", level: 80, Icon: SiNextdotjs, color: "#f7f7f8" },
  { name: "Node.js", level: 80, Icon: SiNodedotjs, color: "#8bd154" },
  { name: "PostgreSQL", level: 75, Icon: SiPostgresql, color: "#79b5e5" },
];

const skillGroups = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "Web development",
    skills: ["React", "Next.js", "Tailwind CSS", "Node.js", "NestJS", "REST APIs"],
  },
  {
    title: "Data and messaging",
    skills: ["PostgreSQL", "Prisma", "Redis", "BullMQ"],
  },
  {
    title: "Cloud and delivery",
    skills: [
      "Google Cloud (GCP)",
      "Docker",
      "Kubernetes",
      "Azure DevOps",
      "Git",
      "CI/CD",
    ],
  },
  {
    title: "Quality and security",
    skills: ["Unit and end-to-end testing", "Datadog RUM", "Semgrep", "Trivy"],
  },
];

export default function SkillSection() {
  return (
    <section id="skill-section" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical skills</h2>
      <ul className="skill-ratings" aria-label="Skill ratings" role="list">
        {skillRatings.map(({ name, level, Icon, color }) => (
          <li className="skill-rating" key={name}>
            <span className="skill-rating-icon" aria-hidden="true">
              <Icon color={color} />
            </span>
            <span className="skill-rating-name">{name}</span>
            <span className="skill-rating-track" aria-hidden="true">
              <span style={{ width: `${level}%` }} />
            </span>
            <span className="skill-rating-value">{level}%</span>
          </li>
        ))}
      </ul>
      <div className="skill-groups">
        {skillGroups.map(({ title, skills }) => (
          <div className="skill-group" key={title}>
            <h3>{title}</h3>
            <ul className="skill-tags" role="list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
