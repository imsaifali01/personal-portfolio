import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Lightbulb,
  Rocket,
} from "lucide-react";
import "./About.css";

const highlights = [
  {
    icon: Code2,
    title: "Clean & Scalabble",
    description: "Focused on writing clean, maintainable and reusable code.",
  },
  {
    icon: Rocket,
    title: "Modern Web",
    description: "Building responsive frontend experiences and reliable backend systems.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Enjoy turning ideas and problems into practical solutions.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    description: "Continuously improving my technical and development skills.",
  },
];

function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">GET TO KNOW ME</p>

          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <p className="section-subtitle">
            A little about my journey, mindset and passion for technology.
          </p>
        </motion.div>

        <div className="about-grid">
          {/* About Content */}
          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-card glass">
              <div className="about-number">01</div>

              <h3>
                Turning Ideas Into{" "}
                <span>Meaningful Software</span>
              </h3>

              <p>
                I'm <strong>MD Saif Ali</strong>, a Computer Science Engineering 
                student and Software Developer passionate about creating 
                modern digital experiences and practical software solutions..
              </p>

              <p>
                I work across frontend and backend development,
                using technologies like React, Java, Spring Boot, REST APIs,
                and MySQL. I enjoy transforming ideas into responsive
                interfaces, reliable backend systems, and well-structured applications.
              </p>

              <p>
                I'm continuously learning, experimenting with
                new technologies, and improving my problem-solving skills
                with the goal of building software that is useful,
                scalable, and impactful.
              </p>

              <div className="about-signature">
                <span>MD SAIF ALI</span>
                <small>Developer • Learner • Creator</small>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="highlight-card glass"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                >
                  <div className="highlight-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

