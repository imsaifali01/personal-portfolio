import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { RevealGroup, RevealItem } from "./Reveal";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <RevealGroup className="hero__content">
          <RevealItem><p className="section-kicker">Software developer · New Delhi</p></RevealItem>
          <RevealItem><h1 className="hero__title">Building useful software with a thoughtful eye for detail.</h1></RevealItem>
          <RevealItem><p className="hero__lead">
            I&apos;m <strong>MD Saif Ali</strong>, a Computer Science Engineering student and software developer focused on responsive interfaces, practical full-stack applications, and reliable backend systems.
          </p></RevealItem>

          <RevealItem><div className="hero__actions">
            <a className="button button--primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
            <a className="button button--outline" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Download resume <Download size={16} /></a>
          </div></RevealItem>

          <RevealItem><div className="hero__links" aria-label="Profile links">
            <a href="https://www.linkedin.com/in/imsaifali01" target="_blank" rel="noopener noreferrer"><FaLinkedinIn size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
            <a href="https://github.com/imsaifali01" target="_blank" rel="noopener noreferrer"><FaGithub size={18} /> GitHub <ArrowUpRight size={14} /></a>
            <a href="mailto:saifali735261@gmail.com"><Mail size={17} /> Email me <ArrowUpRight size={14} /></a>
          </div></RevealItem>
        </RevealGroup>

        <motion.div className="hero__visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <div className="hero__portrait-frame">
            <div className="hero__portrait-accent" />
            <img src="/images/profile/profile.png" alt="MD Saif Ali" fetchPriority="high" />
          </div>
          <div className="hero__note hero__note--top"><span>01</span><strong>Curious by nature</strong><small>Always learning, always building.</small></div>
          <div className="hero__note hero__note--bottom"><span>02</span><strong>Grounded in craft</strong><small>Clean code and clear interfaces.</small></div>
        </motion.div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to the about section">Scroll to explore <ArrowDownRight size={16} /></a>
    </section>
  );
}

export default Hero;
