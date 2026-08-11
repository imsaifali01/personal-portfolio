"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "Hospital Management System",
    category: "Full Stack Web Application",
    description:
      "A complete hospital management application designed to manage patients, doctors, appointments and billing through a structured and user-friendly interface.",
    image: "/images/projects/hmm.png",
    technologies: ["React", "Spring Boot", "Java", "MySQL"],
    github: "https://github.com/",
    Code: "https://github.com/imsaifali01/Hospital-Management-System.git",
  },

  {
    id: "02",
    title: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "A premium personal portfolio designed to showcase development skills, projects, certifications and professional experience with smooth animations.",
    image: "/images/projects/p.png",
    technologies: ["React", "Vite", "CSS", "Framer Motion"],
    github: "https://github.com/",
    Code: "https://github.com/imsaifali01/Personal-Portfolio.git",
  },

  {
    id: "03",
    title: "Birthday Celebration Website",
    category: "Creative Web Experience",
    description:
      "An interactive celebration website featuring animated sections, photo galleries, music, visual effects and a personalized experience.",
    image: "/images/projects/B.png",
    technologies: ["React", "Vite", "CSS", "JavaScript"],
    github: "https://github.com/",
    Code: "https://github.com/imsaifali01/SANIYA-BIRTHDAY.git",
  },

  {
    id: "04",
    title: "Gym Marketplace",
    category: "Web Development",
    description:
      "A fitness-focused web project created with a modern interface for presenting gym products, services and an engaging user experience.",
    image: "/images/projects/G.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/",
    Code: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">

      {/* =========================================
          HEADING
      ========================================= */}

      <motion.div
        className="projects-heading"
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <p className="section-label">
          MY WORK
        </p>

        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <p className="section-subtitle">
          A selection of projects that showcase my
          development skills, creativity and approach
          to solving real-world problems.
        </p>
      </motion.div>


      {/* =========================================
          PROJECT STACK
      ========================================= */}

      <div className="projects-stack">

        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="project-card"
            style={{
              "--stack-index": index,
            }}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.08,
            }}
            transition={{
              duration: 0.55,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* =========================================
                LEFT IMAGE
            ========================================= */}

            <div className="project-image-wrapper">

              <img
                src={project.image}
                alt={project.title}
                className="project-image"
                draggable="false"
              />

              <div className="project-image-overlay">

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                >
                  <ArrowUpRight size={24} />
                </a>

              </div>

              <span className="project-number">
                {project.id}
              </span>

            </div>


            {/* =========================================
                RIGHT CONTENT
            ========================================= */}

            <div className="project-content">

              <div className="project-category">
                {project.category}
              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>


              {/* TECHNOLOGIES */}

              <div className="project-technologies">

                {project.technologies.map(
                  (technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  )
                )}

              </div>


              {/* LINKS */}

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link github"
                >
                  <FaGithub size={17} />

                  <span>
                    GitHub
                  </span>
                </a>

                <a
                  href={project.Code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link live"
                >
                  <span>
                    Code
                  </span>

                  <ArrowUpRight size={15} />
                </a>

              </div>

            </div>

          </motion.article>
        ))}

      </div>


      {/* =========================================
          STACK HINT
      ========================================= */}

      <div className="project-stack-hint">

        <span></span>

        <p>
          Scroll to explore projects
        </p>

        <span></span>

      </div>


      {/* =========================================
          BOTTOM
      ========================================= */}

      <motion.div
        className="projects-bottom"
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
        }}
      >
        <p>
          More projects and experiments coming soon.
        </p>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub size={18} />

          <span>
            Explore GitHub
          </span>

          <ArrowUpRight size={16} />
        </a>

      </motion.div>

    </section>
  );
}

export default Projects;