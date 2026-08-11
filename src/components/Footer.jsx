import {
  ArrowUp,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* =========================================
          HIGHLIGHT HEADING
      ========================================= */}

      <div className="footer-highlight">
        <span className="footer-highlight-label">
          GET IN TOUCH
        </span>

        <h2>
          LET&apos;S BUILD SOMETHING{" "}
          <span>GREAT.</span>
        </h2>

        <p>
          Turning ideas into meaningful digital experiences.
        </p>
      </div>

      {/* =========================================
          TOP
      ========================================= */}

      <div className="footer-top">

        {/* Brand */}

        <div className="footer-brand">

          <a
            href="#"
            className="footer-logo"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
          >
            <span>SAIF</span>
            <small>ALI</small>
          </a>

          <p>
            Frontend Developer passionate about
            building modern, responsive and
            meaningful digital experiences.
          </p>

        </div>

        {/* Navigation */}

        <div className="footer-navigation">

          <span className="footer-heading">
            NAVIGATION
          </span>

          <div className="footer-links">

            <a href="#about">
              About
            </a>

            <a href="#skills">
              Skills
            </a>

            <a href="#projects">
              Projects
            </a>

            <a href="#certifications">
              Certifications
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>

        </div>

        {/* Connect */}

        <div className="footer-connect">

          <span className="footer-heading">
            CONNECT
          </span>

          <div className="footer-socials">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href="mailto:your-email@gmail.com"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

          </div>

        </div>

      </div>

      {/* =========================================
          DIVIDER
      ========================================= */}

      <div className="footer-divider" />

      {/* =========================================
          BOTTOM
      ========================================= */}

      <div className="footer-bottom">

        <p>
          © {currentYear}{" "}
          <span>MD SAIF ALI</span>.
          All rights reserved.
        </p>

        <p className="footer-built">
          Designed &amp; Built with
          <span> React</span>
        </p>

        <button
          type="button"
          className="footer-top-button"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={17} />
        </button>

      </div>

    </footer>
  );
}

export default Footer;
