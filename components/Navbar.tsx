import { HiCodeBracket } from "react-icons/hi2";

const sections = [
  { label: "Home", href: "#home-section" },
  { label: "About", href: "#about-section" },
  { label: "Skills", href: "#skill-section" },
  { label: "Projects", href: "#project-section" },
  { label: "Contact", href: "#contact-section" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner page-shell">
        <a className="wordmark" href="#home-section">
          <HiCodeBracket aria-hidden="true" />
          Tanatorn
        </a>
        <nav className="site-navigation" aria-label="Main navigation">
          <ul>
            {sections.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
