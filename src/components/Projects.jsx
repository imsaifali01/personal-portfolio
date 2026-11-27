import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "Personal Portfolio",
    category: "Frontend development",
    description: "A personal portfolio designed to showcase development skills, projects, certifications, and professional experience with considered motion and responsive layouts.",
    image: "/images/projects/p.png",
    technologies: ["React", "Vite", "CSS", "Framer Motion"],
    repo: "https://github.com/imsaifali01/Personal-Portfolio",
  },
  {
    id: "02",
    title: "Hospital Management System",
    category: "Full-stack web application",
    description: "A complete hospital management application designed to manage patients, doctors, appointments, and billing through a structured and user-friendly interface.",
    image: "/images/projects/hmm.png",
    technologies: ["React", "Spring Boot", "Java", "MySQL"],
    repo: "https://github.com/imsaifali01/Hospital-Management-System",
  },
  {
    id: "03",
    title: "Birthday Celebration Website",
    category: "Creative web experience",
    description: "An interactive celebration website featuring animated sections, photo galleries, music, visual effects, and a personalized experience.",
    image: "/images/projects/B.png",
    technologies: ["React", "Vite", "CSS", "JavaScript"],
    repo: "https://github.com/imsaifali01/SANIYA-BIRTHDAY",
  },
  {
    id: "04",
    title: "Gym Marketplace",
    category: "Web development",
    description: "A fitness-focused web project created with a modern interface for presenting gym products, services, and an engaging user experience.",
    image: "/images/projects/G.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: null,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 42 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.075,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

const maskVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)", scale: 1.06 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    scale: 1,
    transition: { duration: 0.9, ease: [0.77, 0, 0.18, 1] },
  },
};

function useEditorialTilt() {
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const imageXTarget = useMotionValue(0);
  const imageYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 180, damping: 22, mass: 0.7 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 180, damping: 22, mass: 0.7 });
  const imageX = useSpring(imageXTarget, { stiffness: 180, damping: 24, mass: 0.55 });
  const imageY = useSpring(imageYTarget, { stiffness: 180, damping: 24, mass: 0.55 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateTiltAvailability = () => setCanTilt(pointerQuery.matches && !prefersReducedMotion);
    updateTiltAvailability();
    pointerQuery.addEventListener("change", updateTiltAvailability);
    return () => pointerQuery.removeEventListener("change", updateTiltAvailability);
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (!canTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateXTarget.set((0.5 - y) * 5.5);
    rotateYTarget.set((x - 0.5) * 5.5);
    imageXTarget.set((x - 0.5) * 8);
    imageYTarget.set((y - 0.5) * 8);
  };

  const resetPointer = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    imageXTarget.set(0);
    imageYTarget.set(0);
  };

  return {
    canTilt,
    cardStyle: canTilt ? { rotateX, rotateY, transformPerspective: 1200 } : undefined,
    imageStyle: canTilt ? { x: imageX, y: imageY } : undefined,
    handlePointerMove,
    resetPointer,
  };
}

function ProjectActions({ project }) {
  return (
    <motion.div className="editorial-project__actions" variants={itemVariants}>
      {project.live ? (
        <a className="editorial-project__action editorial-project__action--primary" href={project.live} target="_blank" rel="noopener noreferrer">
          Live demo <ArrowUpRight size={15} />
        </a>
      ) : (
        <span className="editorial-project__action editorial-project__action--disabled" aria-disabled="true">
          Live demo unavailable <ExternalLink size={14} />
        </span>
      )}
      {project.repo ? (
        <a className="editorial-project__action" href={project.repo} target="_blank" rel="noopener noreferrer">
          <FaGithub size={15} /> GitHub <ArrowUpRight size={14} />
        </a>
      ) : (
        <span className="editorial-project__action editorial-project__action--disabled" aria-disabled="true">
          Repository pending <FaGithub size={14} />
        </span>
      )}
    </motion.div>
  );
}

function ProjectCard({ project, index, featured = false }) {
  const { cardStyle, imageStyle, handlePointerMove, resetPointer } = useEditorialTilt();

  return (
    <motion.article
      className={`editorial-project ${featured ? "editorial-project--featured" : ""}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label={`${project.title} project`}
    >
      <motion.div className="editorial-project__media" variants={maskVariants}>
        <motion.img
          src={project.image}
          alt={`${project.title} project preview`}
          loading={index === 0 ? "eager" : "lazy"}
          style={imageStyle}
        />
        <span className="editorial-project__number">{project.id}</span>
        <span className="editorial-project__media-label">Selected work</span>
      </motion.div>

      <div className="editorial-project__content">
        <motion.div className="editorial-project__meta" variants={itemVariants}>
          <span>{project.category}</span>
          {featured && <span className="editorial-project__featured-label">Featured project</span>}
        </motion.div>
        <motion.h3 variants={itemVariants}>{project.title}</motion.h3>
        <motion.p variants={itemVariants}>{project.description}</motion.p>
        <motion.div className="editorial-project__technologies" variants={itemVariants} aria-label="Technologies used">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </motion.div>
        <ProjectActions project={project} />
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects-editorial section">
      <div className="container">
        <motion.header className="projects-editorial__header" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.div className="projects-editorial__intro" variants={itemVariants}>
            <p className="projects-editorial__label">SELECTED WORK <span>—</span> 2024 / 2026</p>
            <h2>Things I&apos;ve Built.</h2>
            <p className="projects-editorial__description">A considered selection of interfaces and applications built while exploring the intersection of useful systems, expressive design, and thoughtful frontend craft.</p>
          </motion.div>
          <motion.div className="projects-editorial__index" variants={itemVariants} aria-hidden="true"><span>04</span><small>Projects<br />in focus</small></motion.div>
        </motion.header>

        <div className="projects-editorial__featured">
          <ProjectCard project={projects[0]} index={0} featured />
        </div>

        <div className="projects-editorial__grid">
          {projects.slice(1).map((project, index) => <ProjectCard key={project.id} project={project} index={index + 1} />)}
        </div>
      </div>
    </section>
  );
}

export default Projects;
