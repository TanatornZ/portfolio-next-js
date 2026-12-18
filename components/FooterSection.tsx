import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiArrowUp, HiArrowUpRight } from "react-icons/hi2";
import { SiLeetcode } from "react-icons/si";
import { profile } from "@/constants/profile";

export default function FooterSection() {
  return (
    <footer id="footer-section" className="site-footer">
      <div className="page-shell">
        <section
          className="contact-row"
          id="contact-section"
          aria-labelledby="contact-title"
        >
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>Have a project or a role in mind? Reach out on LinkedIn.</p>
          </div>
          <a
            className="action action-primary"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin aria-hidden="true" /> Connect on LinkedIn
            <HiArrowUpRight aria-hidden="true" />
          </a>
        </section>
        <div className="footer-bottom">
          <p>© {profile.name}</p>
          <div className="footer-links">
            <a
              href={profile.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href={profile.leetcode}
              aria-label="LeetCode"
              target="_blank"
              rel="noreferrer"
            >
              <SiLeetcode aria-hidden="true" />
            </a>
            <a href="#top" aria-label="Back to top">
              <HiArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
