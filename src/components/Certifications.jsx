import { useEffect, useRef, useState } from "react";
import { Award, ArrowUpRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import "./Certifications.css";

const certifications = [
  {
    id: "01",
    title: "Python Programming",
    organization: "Kaggle",
    date: "2026",
    image: "/images/certificates/python.png",
    skills: ["Python", "Programming"],
    link: "/images/certificates/python.png",
  },
  {
    id: "02",
    title: "Google AI Essentials",
    organization: "Google",
    date: "2026",
    image: "/images/certificates/GOOGLE AI.jpg",
    skills: ["AI", "Generative AI"],
    link: "/images/certificates/GOOGLE AI.jpg",
  },
  {
    id: "03",
    title: "Google ADS",
    organization: "Online Certification",
    date: "2026",
    image: "/images/certificates/google ads.jpg",
    skills: ["Google ADS"],
    link: "/images/certificates/google ads.jpg",
  },
];

const vaultCardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.75, when: "beforeChildren", staggerChildren: 0.07 },
  },
};

const vaultItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
};

const vaultImageVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)", scale: 1.06 },
  visible: { clipPath: "inset(0 0% 0 0)", scale: 1, transition: { duration: 0.85, ease: [0.77, 0, 0.18, 1] } },
};

function useCertificateTilt() {
  const reducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const imageXTarget = useMotionValue(0);
  const imageYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 170, damping: 22, mass: 0.65 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 170, damping: 22, mass: 0.65 });
  const imageX = useSpring(imageXTarget, { stiffness: 170, damping: 24, mass: 0.5 });
  const imageY = useSpring(imageYTarget, { stiffness: 170, damping: 24, mass: 0.5 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanTilt(pointerQuery.matches && !reducedMotion);
    update();
    pointerQuery.addEventListener("change", update);
    return () => pointerQuery.removeEventListener("change", update);
  }, [reducedMotion]);

  const handlePointerMove = (event) => {
    if (!canTilt) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateXTarget.set((0.5 - y) * 4.5);
    rotateYTarget.set((x - 0.5) * 4.5);
    imageXTarget.set((x - 0.5) * 6);
    imageYTarget.set((y - 0.5) * 6);
  };

  const resetPointer = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    imageXTarget.set(0);
    imageYTarget.set(0);
  };

  return {
    cardStyle: canTilt ? { rotateX, rotateY, transformPerspective: 1200 } : undefined,
    imageStyle: canTilt ? { x: imageX, y: imageY } : undefined,
    handlePointerMove,
    resetPointer,
  };
}

function CertificateActions({ certificate, featured, onView }) {
  return (
    <motion.div className="vault-card__actions" variants={vaultItemVariants}>
      <button type="button" className={`vault-card__action ${featured ? "vault-card__action--primary" : ""}`} onClick={() => onView(certificate)}>
        {featured ? "View credential" : "View certificate"} <ArrowUpRight size={15} />
      </button>
      {certificate.verificationUrl && (
        <a className="vault-card__verify" href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer">
          Verify credential <ExternalLink size={14} />
        </a>
      )}
    </motion.div>
  );
}

function CertificateCard({ certificate, featured = false, onView }) {
  const { cardStyle, imageStyle, handlePointerMove, resetPointer } = useCertificateTilt();

  return (
    <motion.article
      className={`vault-card ${featured ? "vault-card--featured" : ""}`}
      variants={vaultCardVariants}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label={`${certificate.title} certificate`}
    >
      <motion.button type="button" className="vault-card__preview" variants={vaultImageVariants} onClick={() => onView(certificate)} aria-label={`Open ${certificate.title} certificate`}>
        <motion.img src={certificate.image} alt={`${certificate.title} certificate preview`} loading={featured ? "eager" : "lazy"} style={imageStyle} />
        <span className="vault-card__preview-number">{certificate.id}</span>
        {featured && <span className="vault-card__featured-badge"><Award size={14} /> Featured achievement</span>}
        <span className="vault-card__preview-icon"><ArrowUpRight size={17} /></span>
      </motion.button>

      <div className="vault-card__content">
        <motion.div className="vault-card__meta" variants={vaultItemVariants}>
          <span>{certificate.organization}</span>
          <span>{certificate.date}</span>
        </motion.div>
        <motion.h3 variants={vaultItemVariants}>{certificate.title}</motion.h3>
        <motion.div className="vault-card__skills" variants={vaultItemVariants} aria-label="Certificate skills">
          {certificate.skills.map((skill) => <span key={skill}>{skill}</span>)}
        </motion.div>
        {certificate.credentialId && <motion.p className="vault-card__credential" variants={vaultItemVariants}>Credential ID: {certificate.credentialId}</motion.p>}
        <CertificateActions certificate={certificate} featured={featured} onView={onView} />
      </div>
    </motion.article>
  );
}

function CertificateModal({ certificate, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div className="certificate-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="presentation">
      <motion.div className="certificate-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" initial={{ opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 18 }} transition={{ type: "spring", stiffness: 190, damping: 23 }} onClick={(event) => event.stopPropagation()}>
        <div className="certificate-modal__topbar"><div><span className="eyebrow">Certificate vault</span><h2 id="certificate-modal-title">{certificate.title}</h2></div><button ref={closeButtonRef} type="button" className="certificate-modal__close" onClick={onClose} aria-label="Close certificate preview"><X size={19} /></button></div>
        <div className="certificate-modal__image-wrap"><img src={certificate.image} alt={`${certificate.title} full certificate`} /></div>
        <div className="certificate-modal__footer"><span>{certificate.organization} · {certificate.date}</span>{certificate.verificationUrl && <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential <ExternalLink size={14} /></a>}</div>
      </motion.div>
    </motion.div>
  );
}

function Certifications() {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const featuredCertificate = certifications[0];

  return (
    <section id="certifications" className="certificate-vault section section--tinted">
      <div className="container">
        <motion.header className="certificate-vault__header" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.div className="certificate-vault__intro" variants={vaultItemVariants}>
            <p className="certificate-vault__label">MY ACHIEVEMENTS</p>
            <h2>Proof of Learning.</h2>
            <p>Every certificate represents a milestone in my journey of continuous learning, technical growth and professional development.</p>
          </motion.div>
          <motion.div className="certificate-vault__seal" variants={vaultItemVariants} aria-hidden="true"><Award size={22} /><span>Vault<br />03</span></motion.div>
        </motion.header>

        <motion.div className="certificate-vault__featured" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
          <CertificateCard certificate={featuredCertificate} featured onView={setActiveCertificate} />
        </motion.div>

        <motion.div className="certificate-vault__grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}>
          {certifications.slice(1).map((certificate) => <CertificateCard key={certificate.id} certificate={certificate} onView={setActiveCertificate} />)}
        </motion.div>
      </div>

      <AnimatePresence>{activeCertificate && <CertificateModal certificate={activeCertificate} onClose={() => setActiveCertificate(null)} />}</AnimatePresence>
    </section>
  );
}

export default Certifications;
