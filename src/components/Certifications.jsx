import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
} from "lucide-react";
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

function Certifications() {
  const sliderRef = useRef(null);

  const slideNext = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;

    const card = slider.querySelector(
      ".certificate-card"
    );

    if (!card) return;

    const cardWidth =
      card.getBoundingClientRect().width;

    const gap = 20;

    slider.scrollBy({
      left: cardWidth + gap,
      behavior: "smooth",
    });
  };

  const slidePrevious = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;

    const card = slider.querySelector(
      ".certificate-card"
    );

    if (!card) return;

    const cardWidth =
      card.getBoundingClientRect().width;

    const gap = 20;

    slider.scrollBy({
      left: -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="certifications"
      className="certifications section"
    >
      <div className="container">

        {/* =================================
            HEADING
        ================================= */}

        <motion.div
          className="certifications-heading"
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
            ACHIEVEMENTS
          </p>

          <h2 className="section-title">
            My <span>Certifications</span>
          </h2>

          <p className="section-subtitle">
            Certifications and learning achievements
            that reflect my continuous growth in
            technology and development.
          </p>
        </motion.div>

        {/* =================================
            SLIDER HEADER
        ================================= */}

        <div className="certifications-slider-header">

          <span className="certifications-slider-label">
            CERTIFICATES
          </span>

          <div className="certification-controls">

            <button
              type="button"
              className="certification-arrow"
              onClick={slidePrevious}
              aria-label="Previous certificate"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              className="certification-arrow"
              onClick={slideNext}
              aria-label="Next certificate"
            >
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        {/* =================================
            CERTIFICATION SLIDER
        ================================= */}

        <div
          ref={sliderRef}
          className="certifications-slider"
        >

          {certifications.map(
            (certificate, index) => (
              <motion.article
                className="certificate-card"
                key={certificate.id}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
              >

                {/* =================================
                    IMAGE
                ================================= */}

                <div className="certificate-image">

                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certificate.title} certificate`}
                  >
                    <img
                      src={certificate.image}
                      alt={`${certificate.title} certificate`}
                      loading="lazy"
                    />
                  </a>

                  <div className="certificate-image-overlay">

                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${certificate.title}`}
                    >
                      <ExternalLink
                        size={20}
                      />
                    </a>

                  </div>

                  <span className="certificate-number">
                    {certificate.id}
                  </span>

                </div>

                {/* =================================
                    CONTENT
                ================================= */}

                <div className="certificate-content">

                  <div className="certificate-top">

                    <div className="certificate-icon">
                      <Award size={18} />
                    </div>

                    <span className="certificate-date">
                      {certificate.date}
                    </span>

                  </div>

                  <h3>
                    {certificate.title}
                  </h3>

                  <p className="certificate-organization">
                    {certificate.organization}
                  </p>

                  {/* SKILLS */}

                  <div className="certificate-skills">

                    {certificate.skills.map(
                      (skill) => (
                        <span key={skill}>
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                  {/* VIEW CERTIFICATE */}

                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                  >
                    <span>
                      View Certificate
                    </span>

                    <ArrowUpRight size={16} />
                  </a>

                </div>

              </motion.article>
            )
          )}

        </div>

        {/* =================================
            DRAG HINT
        ================================= */}

        <div className="certification-drag-hint">
          <ArrowLeft size={14} />

          <span>
            Drag or swipe to explore
          </span>

          <ArrowRight size={14} />
        </div>

        {/* =================================
            BOTTOM
        ================================= */}

        <motion.div
          className="certifications-bottom"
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
            duration: 0.7,
          }}
        >
          <div>
            <span>
              CONTINUOUS LEARNING
            </span>

            <p>
              Always learning. Always improving.
            </p>
          </div>

          <Award size={24} />
        </motion.div>

      </div>
    </section>
  );
}

export default Certifications;