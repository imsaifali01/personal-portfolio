import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero-background">
        <div className="hero-glow hero-glow-red"></div>
        <div className="hero-glow hero-glow-gold"></div>
      </div>

      <div className="container hero-container">
        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>

          {/* Intro */}
          <p className="hero-intro">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="hero-title">
            MD <span>SAIF ALI</span>
          </h1>

          {/* Role */}
          <h2 className="hero-role">
            <span>SOFTWARE</span>  DEVELOPER
          </h2>

          {/* Description */}
          <p className="hero-description">
            Software Developer focused on full-stack development, working with React, Java, Spring Boot, and MySQL to build modern, responsive, and reliable applications
          </p>

          {/* Buttons */}
          <div className="hero-buttons">
            <a
              href="#contact"
              className="hero-btn primary"
            >
              Hire Me
              <ArrowDown size={18} />
            </a>

            <a
              href="/resume.pdf"
              className="hero-btn secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
            <span>Connect with me</span>

            {/* GitHub */}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>

        {/* ================= RIGHT VISUAL ================= */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          {/* Orbit */}
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          {/* Profile Image */}
          <div className="hero-image-wrapper">
            <div className="hero-image-border">
              <div className="hero-image">
                <img
                  src="/images/profile/profile.png"
                  alt="MD Saif Ali"
                />
              </div>
            </div>
          </div>

          {/* Floating Card 01 */}
          <div className="floating-card card-top">
            <span></span>
            <p>Creative</p>
          </div>

          {/* Floating Card 02 */}
          <div className="floating-card card-bottom">
            <span></span>
            <p>Developer</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="scroll-indicator"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;

