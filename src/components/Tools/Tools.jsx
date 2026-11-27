import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { FaChrome, FaCss3Alt, FaJava, FaServer } from "react-icons/fa";
import {
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import "./Tools.css";

const categories = [
  {
    id: "01",
    title: "Frontend Development",
    subtitle: "The visible layer \u2014 responsive interfaces with a clear point of view.",
    tone: "sage",
    featured: true,
    technologies: [
      [SiHtml5, "HTML"],
      [FaCss3Alt, "CSS"],
      [SiJavascript, "JavaScript"],
      [SiReact, "React"],
      [SiNextdotjs, "Next.js"],
      [SiTailwindcss, "Tailwind CSS"],
    ],
  },
  {
    id: "02",
    title: "Backend Development",
    subtitle: "Structured services and APIs for dependable applications.",
    tone: "cream",
    technologies: [
      [FaJava, "Java"],
      [SiSpringboot, "Spring Boot"],
      [SiPython, "Python"],
      [FaServer, "REST APIs"],
    ],
  },
  {
    id: "03",
    title: "Database",
    subtitle: "The data layer that keeps applications grounded.",
    tone: "ivory",
    technologies: [[SiMysql, "MySQL"]],
  },
  {
    id: "04",
    title: "Developer Tools",
    subtitle: "The everyday set for writing, testing, versioning and shipping.",
    tone: "walnut",
    technologies: [
      [VscVscode, "VS Code"],
      [SiGit, "Git"],
      [SiGithub, "GitHub"],
      [SiPostman, "Postman"],
      [FaChrome, "Chrome DevTools"],
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 18,
      mass: 0.75,
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function useBentoTilt() {
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(
    () =>
      !prefersReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const magneticXTarget = useMotionValue(0);
  const magneticYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 170, damping: 22, mass: 0.7 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 170, damping: 22, mass: 0.7 });
  const magneticX = useSpring(magneticXTarget, { stiffness: 170, damping: 22, mass: 0.7 });
  const magneticY = useSpring(magneticYTarget, { stiffness: 170, damping: 22, mass: 0.7 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateTiltSupport = () => setCanTilt(mediaQuery.matches);
    mediaQuery.addEventListener?.("change", updateTiltSupport);

    return () => mediaQuery.removeEventListener?.("change", updateTiltSupport);
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (!canTilt) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateXTarget.set(-y * 5);
    rotateYTarget.set(x * 5);
    magneticXTarget.set(x * 5);
    magneticYTarget.set(y * 5);
  };

  const resetPointer = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    magneticXTarget.set(0);
    magneticYTarget.set(0);
  };

  return {
    cardStyle: canTilt
      ? { rotateX, rotateY, x: magneticX, y: magneticY, transformPerspective: 1200 }
      : undefined,
    handlePointerMove,
    resetPointer,
  };
}

function BentoCard({ category }) {
  const { cardStyle, handlePointerMove, resetPointer } = useBentoTilt();

  return (
    <motion.article
      className={`tools-arsenal__card tools-arsenal__card--${category.tone}${category.featured ? " tools-arsenal__card--featured" : ""}`}
      variants={cardVariants}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <span className="tools-arsenal__watermark" aria-hidden="true">
        {category.id}
      </span>

      <motion.div className="tools-arsenal__card-head" variants={itemVariants}>
        <span className="tools-arsenal__number">{category.id}</span>
        <span className="tools-arsenal__status">In practice</span>
      </motion.div>

      <motion.h3 variants={itemVariants}>{category.title}</motion.h3>
      <motion.p className="tools-arsenal__subtitle" variants={itemVariants}>
        {category.subtitle}
      </motion.p>

      <motion.div className="tools-arsenal__technologies" variants={itemVariants} aria-label={`${category.title} technologies`}>
        {category.technologies.map(([Icon, name]) => (
          <motion.span
            className="tools-arsenal__technology"
            key={name}
            whileHover={{ y: -3, scale: 1.04, rotate: -1 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </motion.span>
        ))}
      </motion.div>

      {category.featured && (
        <motion.div className="tools-arsenal__card-footer" variants={itemVariants}>
          <span>Interface layer</span>
          <span aria-hidden="true">&#8599;</span>
        </motion.div>
      )}
    </motion.article>
  );
}

function Tools() {
  return (
    <section id="tools" className="tools-arsenal section section--tinted">
      <div className="container">
        <motion.header
          className="tools-arsenal__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div className="tools-arsenal__intro" variants={itemVariants}>
            <p className="tools-arsenal__label">
              MY DIGITAL TOOLKIT <span>&mdash;</span> 2026
            </p>
            <h2>Tools Behind the Work.</h2>
            <p>A collection of technologies, tools and frameworks that power my development journey.</p>
          </motion.div>

          <motion.div className="tools-arsenal__mark" variants={itemVariants} aria-hidden="true">
            <span>04</span>
            <small>
              Areas
              <br />
              of practice
            </small>
          </motion.div>
        </motion.header>

        <motion.div
          className="tools-arsenal__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}
        >
          {categories.map((category) => (
            <BentoCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Tools;
