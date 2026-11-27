import { motion } from "framer-motion";
import { Code2, GraduationCap, Lightbulb, Rocket } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import "./About.css";

const highlights = [
  { icon: Code2, title: "Clean and scalable", description: "Focused on writing clear, maintainable, and reusable code." },
  { icon: Rocket, title: "Modern web", description: "Building responsive frontend experiences and reliable backend systems." },
  { icon: Lightbulb, title: "Problem solver", description: "Enjoy turning ideas and problems into practical solutions." },
  { icon: GraduationCap, title: "Always learning", description: "Continuously improving my technical and development skills." },
];

function About() {
  return (
    <section id="about" className="about section section--tinted">
      <div className="container">
        <Reveal className="section-heading">
          <p className="section-kicker">A little context</p>
          <h2 className="section-title">A developer who likes to understand the <em>why.</em></h2>
          <p className="section-description">My work sits at the intersection of engineering discipline, curiosity, and a genuine interest in making digital experiences easier to use.</p>
        </Reveal>

        <div className="about__layout">
          <motion.div className="about__story card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <span className="about__number">01</span>
            <RevealGroup className="about__story-copy">
              <RevealItem><h3>Turning ideas into meaningful software.</h3></RevealItem>
              <RevealItem><p>I&apos;m <strong>MD Saif Ali</strong>, a Computer Science Engineering student and Software Developer passionate about creating modern digital experiences and practical software solutions.</p></RevealItem>
              <RevealItem><p>I work across frontend and backend development using React, Java, Spring Boot, REST APIs, and MySQL. I enjoy transforming ideas into responsive interfaces, reliable backend systems, and well-structured applications.</p></RevealItem>
              <RevealItem><p>I&apos;m continuously learning, experimenting with new technologies, and improving my problem-solving skills with the goal of building software that is useful, scalable, and impactful.</p></RevealItem>
              <RevealItem><div className="about__signature"><strong>MD Saif Ali</strong><span>Developer · Learner · Creator</span></div></RevealItem>
            </RevealGroup>
          </motion.div>

          <div className="about__side">
            <div className="about__facts card"><span className="eyebrow">Current direction</span><strong>Computer Science Engineering</strong><p>Growing through hands-on projects, structured learning, and consistent practice.</p></div>
            <div className="about__highlights">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <motion.article className="about__highlight card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                  <span className="about__icon"><Icon size={19} /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
