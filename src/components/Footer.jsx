import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Reveal } from "./Reveal";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container">
        <Reveal className="footer__callout"><span className="section-kicker">Open to possibilities</span><h2>Let&apos;s build something <em>useful.</em></h2><a className="button button--outline" href="mailto:saifali735261@gmail.com">Start a conversation <ArrowUpRight size={16} /></a></Reveal>
        <Reveal className="footer__main" delay={0.08}>
          <div><a className="footer__brand" href="#home" onClick={scrollToTop}>MD Saif Ali</a><p>Software developer building modern, responsive, and meaningful digital experiences.</p></div>
          <div><span className="footer__heading">Explore</span><nav className="footer__links" aria-label="Footer navigation"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav></div>
          <div><span className="footer__heading">Connect</span><div className="footer__socials"><a href="https://github.com/imsaifali01" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={18} /></a><a href="https://www.linkedin.com/in/imsaifali01" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={17} /></a><a href="mailto:saifali735261@gmail.com" aria-label="Email"><Mail size={18} /></a></div></div>
        </Reveal>
        <Reveal className="footer__bottom" delay={0.14}><p>Copyright {currentYear} <strong>MD Saif Ali</strong>. All rights reserved.</p><p>Designed and built with React.</p><button type="button" onClick={scrollToTop} aria-label="Back to top"><ArrowUp size={17} /></button></Reveal>
      </div>
    </footer>
  );
}

export default Footer;
