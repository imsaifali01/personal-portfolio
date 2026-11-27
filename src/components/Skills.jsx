import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, Database, Layers3, Network, Server } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FaCss3Alt, FaDatabase, FaJava, FaServer } from "react-icons/fa";
import {
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import "./Skills.css";

const projects = {
  hospital: {
    title: "Hospital Management System",
    href: "https://github.com/imsaifali01/Hospital-Management-System",
    note: "Java and Spring Boot support the application's core workflows.",
  },
  portfolio: {
    title: "Personal Portfolio",
    href: "https://github.com/imsaifali01/Personal-Portfolio",
    note: "React and CSS shape a responsive, expressive frontend experience.",
  },
  birthday: {
    title: "Birthday Celebration Website",
    href: "https://github.com/imsaifali01/SANIYA-BIRTHDAY",
    note: "React, CSS, and JavaScript create the interactive celebration.",
  },
  gym: {
    title: "Gym Marketplace",
    note: "HTML, CSS, and JavaScript form the product presentation layer.",
  },
};

const skillGroups = [
  {
    id: "01",
    title: "Programming & Problem Solving",
    descriptor: "Languages + logic",
    purpose: "Turning requirements into clear logic with the languages I use to build reliable software foundations.",
    icon: Code2,
    featured: true,
    skills: [
      [FaJava, "Java"],
      [SiPython, "Python"],
      [SiJavascript, "JavaScript"],
    ],
    projects: [projects.hospital, projects.birthday],
  },
  {
    id: "02",
    title: "Frontend Development",
    descriptor: "Interfaces + interaction",
    purpose: "Creating responsive, interactive and user-friendly digital experiences that feel considered on every screen.",
    icon: Layers3,
    skills: [
      [SiHtml5, "HTML"],
      [FaCss3Alt, "CSS"],
      [SiTailwindcss, "Tailwind CSS"],
      [SiReact, "React"],
      [SiNextdotjs, "Next.js"],
    ],
    projects: [projects.portfolio, projects.birthday, projects.gym],
  },
  {
    id: "03",
    title: "Backend Development",
    descriptor: "Services + APIs",
    purpose: "Building structured application logic and dependable service layers for useful, API-driven products.",
    icon: Server,
    skills: [
      [FaJava, "Java"],
      [SiSpringboot, "Spring Boot"],
      [FaServer, "REST APIs"],
      [FaDatabase, "Spring Data JPA"],
    ],
    projects: [projects.hospital],
  },
  {
    id: "04",
    title: "Data & Persistence",
    descriptor: "Structure + retrieval",
    purpose: "Keeping application data structured, available and useful through a dependable relational persistence layer.",
    icon: Database,
    skills: [[SiMysql, "MySQL"]],
    projects: [{ ...projects.hospital, note: "MySQL provides the structured persistence layer." }],
  },
  {
    id: "05",
    title: "System Integration",
    descriptor: "Full-stack thinking",
    purpose: "Connecting frontend, backend and data components into complete applications that work as one system.",
    icon: Network,
    skills: [
      [SiReact, "React"],
      [SiSpringboot, "Spring Boot"],
      [FaServer, "REST APIs"],
    ],
    projects: [{ ...projects.hospital, note: "React, Spring Boot, Java, and MySQL meet in one full-stack application." }],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 88,
      damping: 18,
      mass: 0.75,
      when: "beforeChildren",
      staggerChildren: 0.055,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 13 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

function useSkillMotion() {
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(
    () =>
      !prefersReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const spotlightX = useMotionValue("50%");
  const spotlightY = useMotionValue("50%");
  const rotateX = useSpring(rotateXTarget, { stiffness: 165, damping: 23, mass: 0.7 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 165, damping: 23, mass: 0.7 });
  const isTiltEnabled = canTilt && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return undefined;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateTiltAvailability = () => setCanTilt(pointerQuery.matches);

    pointerQuery.addEventListener?.("change", updateTiltAvailability);
    return () => pointerQuery.removeEventListener?.("change", updateTiltAvailability);
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (!isTiltEnabled) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    rotateXTarget.set((0.5 - y) * 4.5);
    rotateYTarget.set((x - 0.5) * 4.5);
    spotlightX.set(`${x * 100}%`);
    spotlightY.set(`${y * 100}%`);
  };

  const resetPointer = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    spotlightX.set("50%");
    spotlightY.set("50%");
  };

  return {
    style: {
      ...(isTiltEnabled ? { rotateX, rotateY, transformPerspective: 1200 } : {}),
      "--spotlight-x": spotlightX,
      "--spotlight-y": spotlightY,
    },
    handlePointerMove,
    resetPointer,
  };
}

function ProjectConnection({ project }) {
  const projectContent = (
    <>
      <strong>{project.title}</strong>
      <span>{project.note}</span>
    </>
  );

  return (
    <div className="skills-matrix__project">
      <span className="skills-matrix__project-label">Project connection</span>
      {project.href ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer">
          {projectContent}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ) : (
        <span className="skills-matrix__project-reference">{projectContent}</span>
      )}
    </div>
  );
}

function SkillCard({ group }) {
  const CategoryIcon = group.icon;
  const { style, handlePointerMove, resetPointer } = useSkillMotion();

  return (
    <motion.article
      className={`skills-matrix__card${group.featured ? " skills-matrix__card--featured" : ""}`}
      variants={cardVariants}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-labelledby={`skill-title-${group.id}`}
    >
      <div className="skills-matrix__card-top">
        <motion.span className="skills-matrix__number" variants={itemVariants}>{group.id}</motion.span>
        <motion.span className="skills-matrix__descriptor" variants={itemVariants}>{group.descriptor}</motion.span>
      </div>

      <motion.div className="skills-matrix__icon" variants={itemVariants} aria-hidden="true">
        <CategoryIcon size={20} strokeWidth={1.6} />
      </motion.div>
      <motion.h3 id={`skill-title-${group.id}`} variants={itemVariants}>{group.title}</motion.h3>
      <motion.p className="skills-matrix__purpose" variants={itemVariants}>{group.purpose}</motion.p>

      <motion.div className="skills-matrix__skills" variants={itemVariants} aria-label={`${group.title} skills`}>
        {group.skills.map(([Icon, name]) => (
          <motion.span
            className="skills-matrix__skill"
            key={name}
            whileHover={{ y: -3, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </motion.span>
        ))}
      </motion.div>

      <motion.div className="skills-matrix__connections" variants={itemVariants}>
        {group.projects.map((project) => <ProjectConnection key={`${group.id}-${project.title}`} project={project} />)}
      </motion.div>
    </motion.article>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-matrix section">
      <div className="container">
        <motion.header
          className="skills-matrix__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div className="skills-matrix__intro" variants={itemVariants}>
            <p className="skills-matrix__eyebrow">WHAT I BRING TO THE TABLE</p>
            <h2>Skills With Purpose.</h2>
            <p>Technical knowledge means more when it solves real problems. Here&apos;s how I turn my skills into practical solutions.</p>
          </motion.div>
          <motion.div className="skills-matrix__mark" variants={itemVariants} aria-hidden="true">
            <span>05</span>
            <small>Ways of<br />working</small>
          </motion.div>
        </motion.header>

        <motion.div
          className="skills-matrix__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {skillGroups.map((group) => <SkillCard key={group.id} group={group} />)}
        </motion.div>

        <motion.div className="skills-matrix__footer" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}>
          <span />
          <p>Always learning. Always building. Always improving.</p>
          <span />
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
