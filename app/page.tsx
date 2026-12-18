import HomeSection from "@/components/HomeSection";
import ProjectSection from "@/components/ProjectSection";
import FooterSection from "@/components/FooterSection";
import SkillSection from "@/components/SkillSection";

export default function Home() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <HomeSection />
        <div className="profile-band">
          <div className="profile-layout page-shell">
            <section id="about-section" aria-labelledby="about-title">
              <h2 id="about-title">About me</h2>
              <div className="about-copy">
                <p>
                  Software Engineer with a strong focus on scalable system design
                  and workflow optimization in enterprise web applications.
                  Skilled at architecting responsive user experiences by
                  separating real-time operations from background processing.
                  Uses AI tools to evaluate design options and speed up coding.
                  Also ensures production stability by tracing user issues to
                  their root cause and writing automated tests to prevent
                  regressions.
                </p>
              </div>
            </section>
            <SkillSection />
          </div>
        </div>
        <ProjectSection />
      </main>
      <FooterSection />
    </>
  );
}
