import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: "saifali735261@gmail.com", href: "mailto:saifali735261@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 7352618279", href: "tel:+917352618279" },
  { icon: MapPin, label: "Location", value: "New Delhi, India", href: "https://www.google.com/maps/place/New+Delhi,+Delhi,+India" },
];

const PROJECT_TYPES = [
  "Website Development",
  "Freelance Project",
  "Job Opportunity",
  "Collaboration",
  "General Inquiry",
  "Other",
];

const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.75 },
  },
};

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function useMagneticButton() {
  const prefersReducedMotion = useReducedMotion();
  const [canMove, setCanMove] = useState(
    () =>
      !prefersReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const xTarget = useMotionValue(0);
  const yTarget = useMotionValue(0);
  const x = useSpring(xTarget, { stiffness: 220, damping: 24, mass: 0.45 });
  const y = useSpring(yTarget, { stiffness: 220, damping: 24, mass: 0.45 });
  const isEnabled = canMove && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return undefined;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerSupport = () => setCanMove(pointerQuery.matches);
    pointerQuery.addEventListener?.("change", updatePointerSupport);
    return () => pointerQuery.removeEventListener?.("change", updatePointerSupport);
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (!isEnabled) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const xPosition = (event.clientX - bounds.left) / bounds.width - 0.5;
    const yPosition = (event.clientY - bounds.top) / bounds.height - 0.5;
    xTarget.set(xPosition * 5);
    yTarget.set(yPosition * 5);
  };

  const resetPointer = () => {
    xTarget.set(0);
    yTarget.set(0);
  };

  return { style: isEnabled ? { x, y } : undefined, handlePointerMove, resetPointer };
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <motion.p className="contact-editorial__field-error" id={id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
      <AlertCircle size={13} aria-hidden="true" /> {message}
    </motion.p>
  );
}

function ContactField({ id, label, error, children }) {
  const errorId = `${id}-error`;
  return (
    <div className={`contact-editorial__field${error ? " contact-editorial__field--error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children({ "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined, id })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const { style: submitStyle, handlePointerMove, resetPointer } = useMagneticButton();

  const clearFieldError = (event) => {
    const { name } = event.target;
    if (!fieldErrors[name]) return;
    setFieldErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  };

  const validateForm = (form) => {
    const values = Object.fromEntries(new FormData(form).entries());
    const errors = {};

    if (!values.name?.trim()) errors.name = "Please enter your full name.";
    if (!values.email?.trim()) errors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
    if (!values.subject) errors.subject = "Please choose what you would like to discuss.";
    if (!values.message?.trim()) errors.message = "Please share a little about your idea or opportunity.";

    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const errors = validateForm(form);
    setFieldErrors(errors);
    setStatus(null);
    if (Object.keys(errors).length) return;

    const { VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
    setIsSending(true);

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: "The contact form is not configured yet. Please email me directly." });
      setIsSending(false);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setStatus({ type: "success", message: "Message sent successfully. I'll get back to you soon." });
      setFieldErrors({});
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({ type: "error", message: "Something went wrong. Please email me directly instead." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-editorial section">
      <div className="container">
        <motion.div className="contact-editorial__grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={staggerVariants}>
          <motion.div className="contact-editorial__copy" variants={revealVariants}>
            <span className="contact-editorial__eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let&apos;s Build Something Great.</h2>
            <p className="contact-editorial__description">Have an idea, an opportunity or just want to connect? I&apos;d love to hear from you.</p>

            <div className="contact-editorial__personal">
              <span className="contact-editorial__personal-label">A little about me</span>
              <p>I&apos;m MD Saif Ali, a Computer Science Engineering student and software developer focused on responsive interfaces, practical full-stack applications and reliable backend systems.</p>
            </div>

            <div className="contact-editorial__details" aria-label="Contact details">
              {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
                <a className="contact-editorial__detail" href={href} key={label} target={label === "Location" ? "_blank" : undefined} rel={label === "Location" ? "noopener noreferrer" : undefined}>
                  <span className="contact-editorial__detail-icon"><Icon size={16} aria-hidden="true" /></span>
                  <span className="contact-editorial__detail-copy"><small>{label}</small><strong>{value}</strong></span>
                  <ArrowUpRight className="contact-editorial__detail-arrow" size={15} aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="contact-editorial__socials">
              <span className="contact-editorial__personal-label">Elsewhere</span>
              <a href="https://github.com/imsaifali01" target="_blank" rel="noopener noreferrer"><FaGithub size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </motion.div>

          <motion.div className="contact-editorial__form-panel" variants={revealVariants}>
            <div className="contact-editorial__form-heading">
              <div><span className="contact-editorial__form-eyebrow">SEND A MESSAGE</span><h3>Let&apos;s make it concrete.</h3></div>
              <span className="contact-editorial__form-mark" aria-hidden="true"><Send size={19} /></span>
            </div>

            <form className="contact-editorial__form" onSubmit={handleSubmit} noValidate>
              <div className="contact-editorial__row">
                <ContactField id="name" label="Full Name" error={fieldErrors.name}>
                  {(props) => <input {...props} type="text" name="name" placeholder="Your name" autoComplete="name" required onChange={clearFieldError} />}
                </ContactField>
                <ContactField id="email" label="Email Address" error={fieldErrors.email}>
                  {(props) => <input {...props} type="email" name="email" placeholder="you@example.com" autoComplete="email" required onChange={clearFieldError} />}
                </ContactField>
              </div>

              <ContactField id="subject" label="Subject / Project Type" error={fieldErrors.subject}>
                {(props) => (
                  <select {...props} name="subject" defaultValue="" required onChange={clearFieldError}>
                    <option value="" disabled>Select an option</option>
                    {PROJECT_TYPES.map((type) => <option value={type} key={type}>{type}</option>)}
                  </select>
                )}
              </ContactField>

              <ContactField id="message" label="Message" error={fieldErrors.message}>
                  {(props) => <textarea {...props} name="message" rows="6" placeholder="Tell me about your project or idea..." required onChange={clearFieldError} />}
              </ContactField>

              <div className="contact-editorial__submit-row">
                <motion.button className="contact-editorial__submit" type="submit" disabled={isSending} style={submitStyle} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
                  {isSending ? "Sending..." : "Send Message"}
                  {isSending ? <Loader2 className="contact-editorial__button-loader" size={16} aria-hidden="true" /> : <motion.span whileHover={{ x: 3, y: -3 }}><ArrowUpRight size={17} aria-hidden="true" /></motion.span>}
                </motion.button>
                <span className="contact-editorial__required-note">Required fields marked by validation</span>
              </div>

              <div className="contact-editorial__conversation-note">
                <strong>Every great project starts with a simple conversation.</strong>
                <p>Whether you have an idea waiting to be built, a challenge that needs solving, or an opportunity worth exploring, I&apos;m always excited to connect with people who believe in creating something meaningful. Let&apos;s turn your next idea into something real.</p>
              </div>

              <div className="contact-editorial__social-actions" aria-label="Social contact links">
                <a className="contact-editorial__social-action" href="https://www.linkedin.com/in/imsaifali01" target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn size={14} aria-hidden="true" /> LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a className="contact-editorial__social-action" href="https://github.com/imsaifali01" target="_blank" rel="noopener noreferrer">
                  <FaGithub size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a className="contact-editorial__social-action" href="mailto:saifali735261@gmail.com">
                  <Mail size={15} aria-hidden="true" /> Email <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <AnimatePresence mode="wait">
                {status && (
                  <motion.p className={`contact-editorial__status contact-editorial__status--${status.type}`} key={status.type} initial={{ opacity: 0, y: -7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} role="status">
                    {status.type === "success" ? <CheckCircle2 size={16} aria-hidden="true" /> : <AlertCircle size={16} aria-hidden="true" />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </motion.div>

        <motion.div className="contact-editorial__closing" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5 }}>
          <span>Have something in mind?</span>
          <a href="mailto:saifali735261@gmail.com">Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
