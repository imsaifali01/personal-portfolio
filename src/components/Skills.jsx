"use client";

import { motion } from "framer-motion";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiSpringboot,
  SiPython,
  SiTailwindcss,
  SiHibernate,
  SiMongodb,
} from "react-icons/si";

import {
  FaCss3Alt,
  FaJava,
  FaServer,
  FaDatabase,
  FaCogs,
} from "react-icons/fa";

import "./Skills.css";


/* =========================================
   LANGUAGES
========================================= */

const languages = [
  {
    id: "01",
    name: "Java",
    icon: FaJava,
    className: "java",
  },
  {
    id: "02",
    name: "Python",
    icon: SiPython,
    className: "python",
  },
  {
    id: "03",
    name: "JavaScript",
    icon: SiJavascript,
    className: "javascript",
  },
];


/* =========================================
   FRONTEND
========================================= */

const frontend = [
  {
    id: "01",
    name: "HTML",
    icon: SiHtml5,
    className: "html",
  },
  {
    id: "02",
    name: "CSS",
    icon: FaCss3Alt,
    className: "css",
  },
  {
    id: "03",
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    className: "tailwind",
  },
  {
    id: "04",
    name: "JavaScript",
    icon: SiJavascript,
    className: "javascript",
  },
  {
    id: "05",
    name: "React",
    icon: SiReact,
    className: "react",
  },
  {
    id: "06",
    name: "Next.js",
    icon: SiNextdotjs,
    className: "nextjs",
  },
];


/* =========================================
   BACKEND
========================================= */

const backend = [
  {
    id: "01",
    name: "Java",
    icon: FaJava,
    className: "java",
  },
  {
    id: "02",
    name: "Spring Boot",
    icon: SiSpringboot,
    className: "springboot",
  },
  {
    id: "03",
    name: "REST API",
    icon: FaServer,
    className: "restapi",
  },
  {
    id: "04",
    name: "Spring Data JPA",
    icon: FaDatabase,
    className: "jpa",
  },
  {
    id: "05",
    name: "Hibernate",
    icon: SiHibernate,
    className: "hibernate",
  },
  {
    id: "06",
    name: "Maven",
    icon: FaCogs,
    className: "maven",
  },
];


/* =========================================
   SKILL ROW
========================================= */

function SkillRow({ title, items }) {
  return (
    <div className="skills-row">

      {/* CATEGORY HEADING */}

      <div className="skills-row-heading">
        <span>{title}</span>
      </div>


      {/* MARQUEE */}

      <div className="skills-marquee">

        <div className="skills-track">

          {/* FIRST SET */}

          {items.map((skill) => {

            const Icon = skill.icon;

            return (
              <div
                className="skill-item"
                key={`first-${title}-${skill.id}`}
              >

                <Icon
                  className={`skill-logo ${skill.className}`}
                  size={34}
                  aria-hidden="true"
                />

                <span className="skill-name">
                  {skill.name}
                </span>

              </div>
            );
          })}


          {/* DUPLICATE SET */}

          {items.map((skill) => {

            const Icon = skill.icon;

            return (
              <div
                className="skill-item"
                key={`second-${title}-${skill.id}`}
                aria-hidden="true"
              >

                <Icon
                  className={`skill-logo ${skill.className}`}
                  size={34}
                  aria-hidden="true"
                />

                <span className="skill-name">
                  {skill.name}
                </span>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
}


/* =========================================
   MAIN COMPONENT
========================================= */

function Skills() {
  return (
    <section
      className="skills section"
      id="skills"
    >

      <div className="container">

        {/* =================================
            MAIN HEADING
        ================================= */}

        <motion.div
          className="skills-heading"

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
          }}

          transition={{
            duration: 0.7,
          }}
        >

          <p className="section-label">
            MY EXPERTISE
          </p>

          <h2 className="section-title">
            Skills & <span>Technologies</span>
          </h2>

          <p className="section-subtitle">
            Technologies I use to build modern,
            responsive and scalable applications.
          </p>

        </motion.div>


        {/* =================================
            LANGUAGES
        ================================= */}

        <SkillRow
          title="LANGUAGES"
          items={languages}
        />


        {/* =================================
            FRONTEND
        ================================= */}

        <SkillRow
          title="FRONTEND"
          items={frontend}
        />


        {/* =================================
            BACKEND
        ================================= */}

        <SkillRow
          title="BACKEND"
          items={backend}
        />


        {/* =================================
            FOOTER
        ================================= */}

        <motion.div
          className="skills-footer"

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

          <span className="skills-footer-line"></span>

          <p>
            Always learning. Always building.
            Always improving.
          </p>

          <span className="skills-footer-line"></span>

        </motion.div>

      </div>

    </section>
  );
}


export default Skills;
