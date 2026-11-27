import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.href.slice(1))];
    const visibleSections = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibleSections.set(entry.target.id, entry));
        const currentSection = [...visibleSections.values()]
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (currentSection) setActiveSection(currentSection.target.id);
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: [0, 0.15, 0.5] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#home" onClick={() => handleNavClick("home")}>
          <span className="navbar__brand-mark">SA</span>
          <span className="navbar__brand-copy">
            <strong>MD Saif Ali</strong>
            <small>Software Developer</small>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          <a className={activeSection === "home" ? "navbar__link--active" : ""} href="#home" onClick={() => handleNavClick("home")} aria-current={activeSection === "home" ? "page" : undefined}>Home</a>
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            return <a className={activeSection === sectionId ? "navbar__link--active" : ""} key={item.name} href={item.href} onClick={() => handleNavClick(sectionId)} aria-current={activeSection === sectionId ? "page" : undefined}>{item.name}</a>;
          })}
        </nav>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav id="mobile-navigation" className={`navbar__mobile ${isOpen ? "navbar__mobile--open" : ""}`} aria-label="Mobile navigation">
        <a className={activeSection === "home" ? "navbar__link--active" : ""} href="#home" onClick={() => handleNavClick("home")} aria-current={activeSection === "home" ? "page" : undefined}>Home</a>
        {navItems.map((item) => {
          const sectionId = item.href.slice(1);
          return <a className={activeSection === sectionId ? "navbar__link--active" : ""} key={item.name} href={item.href} onClick={() => handleNavClick(sectionId)} aria-current={activeSection === sectionId ? "page" : undefined}>{item.name}</a>;
        })}
      </nav>
    </header>
  );
}

export default Navbar;
