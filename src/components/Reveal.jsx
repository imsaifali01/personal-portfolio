import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const itemVariants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export function Reveal({ children, className = "", delay = 0, y = 34, amount = 0.18 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className = "", delayChildren = 0.04, staggerChildren = 0.08 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        show: { transition: { delayChildren, staggerChildren } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className = "" }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
