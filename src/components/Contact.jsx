import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const contactDetails = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "saifali735261@gmail.com",
    href: "mailto:saifali735261@gmail.com",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+91 7352618279",
    href: "tel:+917352618279",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "NEW DELHI, INDIA",
    href: "https://www.google.com/maps/place/New+Delhi,+Delhi,+India",
  },
];

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

 const handleSubmit = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;

  setIsSending(true);
  setStatus("");

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus(
      "Message sent successfully. I'll get back to you soon."
    );

    form.reset();
  } catch (error) {
    console.error("EmailJS Error:", error);

    setStatus(
      "Something went wrong. Please try again."
    );
  } finally {
    setIsSending(false);
  }
};

  return (
    <section
      id="contact"
      className="contact section"
    >
      <div className="container">

        {/* =========================
            HEADING
        ========================= */}

        <motion.div
          className="contact-heading"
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
            GET IN TOUCH
          </p>

          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>

          <p className="section-subtitle">
            Have a project, opportunity or idea?
            Let's create something meaningful together.
          </p>
        </motion.div>

        {/* =========================
            CONTACT CONTENT
        ========================= */}

        <div className="contact-grid">

          {/* =========================
              LEFT SIDE
          ========================= */}

          <motion.div
            className="contact-left"
            initial={{
              opacity: 0,
              x: -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            {/* Intro */}

            <div className="contact-intro glass">

              <span className="contact-index">
                01
              </span>

              <h3>
                LET'S BUILD SOMETHING
                <span> GREAT.</span>
              </h3>

              <p>
                Whether you have a project idea,
                internship opportunity, collaboration
                or simply want to say hello, feel free
                to reach out.
              </p>

            </div>

            {/* Contact Details */}

            <div className="contact-details">

              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.href}
                    className="contact-detail glass"
                    key={item.label}
                  >

                    <div className="contact-detail-icon">
                      <Icon size={19} />
                    </div>

                    <div className="contact-detail-content">

                      <span>
                        {item.label}
                      </span>

                      <p>
                        {item.value}
                      </p>

                    </div>

                    <ArrowUpRight
                      className="contact-detail-arrow"
                      size={16}
                    />

                  </a>
                );
              })}

            </div>

            {/* Social */}

            <div className="contact-social">

              <span>
                FIND ME ONLINE
              </span>

              <div>

                <a
                  href="https://github.com/imsaifali01"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={19} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={19} />
                </a>

              </div>

            </div>

          </motion.div>

          {/* =========================
              RIGHT SIDE — FORM
          ========================= */}

          <motion.div
            className="contact-form-card glass"
            initial={{
              opacity: 0,
              x: 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
          >

            <div className="contact-form-header">

              <div>
                <span>
                  SEND A MESSAGE
                </span>

                <h3>
                  Start a conversation
                </h3>
              </div>

              <div className="contact-send-icon">
                <Send size={19} />
              </div>

            </div>

            {/* =========================
                FORM
            ========================= */}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* Name */}

              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="contact-name">
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />

                </div>

                {/* Email */}

                <div className="form-group">

                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />

                </div>

              </div>

              {/* Subject */}

              <div className="form-group">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  required
                />

              </div>

              {/* Message */}

              <div className="form-group">

                <label htmlFor="contact-message">
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project or idea..."
                  required
                />

              </div>

              {/* Submit */}

              <button
                type="submit"
                className="contact-submit"
                disabled={isSending}
              >

                <span>
                  {isSending
                    ? "Sending..."
                    : "Send Message"}
                </span>

                <Send size={17} />

              </button>

              {/* Status */}

              {status && (
                <p
                  className={`contact-status ${
                    status.includes("successfully")
                      ? "success"
                      : "error"
                  }`}
                >
                  {status}
                </p>
              )}

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;