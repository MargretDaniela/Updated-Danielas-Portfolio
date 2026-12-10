import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
  FaWhatsapp, FaLinkedin, FaGithub, FaInstagram, FaEnvelope,
} from "react-icons/fa";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";
import useReveal from "../hooks/useReveal";

const socials = [
  { label: "GitHub",    href: "https://github.com/MargretDaniela",          Icon: FaGithub },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/margret-daniela-613ab5336/",        Icon: FaLinkedin },
  { label: "WhatsApp",  href: "https://wa.me/256767724297",                  Icon: FaWhatsapp },
  { label: "Instagram", href: "https://www.instagram.com/margret.daniela/",                  Icon: FaInstagram },
  { label: "Email",     href: "mailto:danielamargret6@gmail.com",            Icon: FaEnvelope },
];

const Contact = () => {
  const { colors } = useTheme();
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent]       = useState(false);

  const [leftRef,  leftVisible]  = useReveal();
  const [rightRef, rightVisible] = useReveal();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <section className="contact-section">
      <Container>
        <div className="contact-header">
          <span className="contact-eyebrow">Get In Touch</span>
          <h2 className="contact-heading">Let's Connect</h2>
          <p className="contact-subtext">
            Open to freelance work, full-time roles, and interesting collaborations.
            Drop me a message. I read every one.
          </p>
        </div>

        <Row className="g-5 align-items-start">
          {/* ── left info panel ── */}
          <Col
            xs={12} md={5}
            ref={leftRef}
            className={`contact-reveal ${leftVisible ? "is-visible" : ""}`}
          >
            <div className="contact-info-card">
              <h3 className="cic-title">Have a project in mind?</h3>
              <p className="cic-body">
                I'm always open to discussing new projects and opportunities.
                Let's build something great together.
              </p>

              <ul className="cic-list">
                <li>
                  <span className="cic-icon">📍</span>
                  <span>Kampala, Uganda (remote-friendly)</span>
                </li>
                <li>
                  <span className="cic-icon">📱</span>
                  <a href="tel:+256767724297">+256 767 724 297</a>
                </li>
                <li>
                  <span className="cic-icon">✉️</span>
                  <a href="mailto:danielamargret6@gmail.com">danielamargret6@gmail.com</a>
                </li>
              </ul>

              <div className="cic-socials">
                <p className="cic-follow">Follow me</p>
                <div className="d-flex gap-2 flex-wrap">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="contact-icon"
                      aria-label={label}
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Col>

          {/* ── right form ── */}
          <Col
            xs={12} md={7}
            ref={rightRef}
            className={`contact-reveal contact-reveal-delay ${rightVisible ? "is-visible" : ""}`}
          >
            <Form onSubmit={handleSubmit} className="contact-card">
              <div className="contact-stamp">postcard</div>

              <Row className="g-3">
                <Col xs={12} sm={6}>
                  <Form.Group>
                    <Form.Label className="contact-label">Name</Form.Label>
                    <Form.Control
                      className="contact-input"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col xs={12} sm={6}>
                  <Form.Group>
                    <Form.Label className="contact-label">Email</Form.Label>
                    <Form.Control
                      className="contact-input"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Form.Group>
                    <Form.Label className="contact-label">Message</Form.Label>
                    <Form.Control
                      className="contact-input"
                      as="textarea"
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Button type="submit" className="contact-submit w-100 mt-1">
                    Send Message ✉️
                  </Button>
                  <p className={`contact-sent mt-3 ${sent ? "is-visible" : ""}`} role="status">
                    {sent ? "🎉 Message sent! I'll get back to you soon." : ""}
                  </p>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </Container>

      <style>{`
        .contact-section {
          background: ${colors.oat};
          padding: 6rem 0;
        }
        .contact-header { text-align: center; margin-bottom: 3.5rem; }
        .contact-eyebrow {
          font-family: ${fonts.mono};
          font-size: 0.78rem; letter-spacing: 0.08em;
          text-transform: uppercase; color: ${colors.coffee};
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          border-radius: 999px; padding: 0.25rem 0.8rem;
          display: inline-block; margin-bottom: 0.6rem;
        }
        .contact-heading {
          font-family: ${fonts.display};
          font-weight: 700; font-size: clamp(1.9rem,4vw,2.4rem);
          color: ${colors.espresso}; margin-bottom: 0.75rem;
        }
        .contact-subtext {
          font-family: ${fonts.body};
          color: ${colors.espresso}; opacity: 0.75;
          font-size: 1rem; max-width: 480px; margin: 0 auto;
          line-height: 1.6;
        }

        /* info card */
        .contact-info-card {
          background: ${colors.espresso};
          border-radius: 14px;
          padding: 2rem 1.75rem;
          color: ${colors.cream};
          height: 100%;
        }
        .cic-title {
          font-family: ${fonts.display};
          font-weight: 700; font-size: 1.35rem;
          color: ${colors.cream}; margin-bottom: 0.75rem;
        }
        .cic-body {
          font-family: ${fonts.body};
          font-size: 0.95rem; line-height: 1.6;
          opacity: 0.8; margin-bottom: 1.5rem;
        }
        .cic-list {
          list-style: none; padding: 0; margin: 0 0 1.5rem;
          display: flex; flex-direction: column; gap: 0.75rem;
        }
        .cic-list li {
          display: flex; align-items: center; gap: 0.75rem;
          font-family: ${fonts.body}; font-size: 0.9rem;
          opacity: 0.88;
        }
        .cic-icon { font-size: 1.1rem; flex-shrink: 0; }
        .cic-list a {
          color: ${colors.gold}; text-decoration: none;
          border-bottom: 1px dashed rgba(201,160,99,0.4);
          transition: color 0.2s, border-color 0.2s;
        }
        .cic-list a:hover { color: ${colors.cream}; border-color: ${colors.cream}; }

        .cic-follow {
          font-family: ${fonts.mono}; font-size: 0.75rem;
          text-transform: uppercase; letter-spacing: 0.08em;
          opacity: 0.6; margin-bottom: 0.65rem;
        }

        /* form card */
        .contact-card {
          position: relative;
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          border-radius: 14px;
          padding: 2.25rem 2rem;
          box-shadow: 0 12px 32px rgba(58,36,21,0.1);
        }
        .contact-stamp {
          position: absolute;
          top: -14px; right: 24px;
          background: ${colors.oat};
          border: 2px dashed ${colors.caramel};
          color: ${colors.caramel};
          font-family: ${fonts.mono};
          font-size: 0.62rem; text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 0.3rem 0.7rem;
          transform: rotate(3deg);
          border-radius: 2px;
        }
        .contact-label {
          font-family: ${fonts.body};
          color: ${colors.espresso}; font-weight: 500;
          font-size: 0.9rem;
        }
        .contact-input {
          background: ${colors.oat} !important;
          border: 1px solid ${colors.oatDeep} !important;
          font-family: ${fonts.body} !important;
          color: ${colors.espresso} !important;
          border-radius: 8px !important;
        }
        .contact-input:focus {
          border-color: ${colors.caramel} !important;
          box-shadow: 0 0 0 3px rgba(169,113,60,0.18) !important;
        }
        .contact-submit {
          font-family: ${fonts.body} !important;
          font-weight: 600 !important;
          background-color: ${colors.coffee} !important;
          border-color: ${colors.coffee} !important;
          border-radius: 999px !important;
          padding: 0.65rem !important;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease !important;
        }
        .contact-submit:hover {
          background-color: ${colors.coffeeDark} !important;
          border-color: ${colors.coffeeDark} !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 10px 24px rgba(74,44,23,0.26) !important;
        }
        .contact-sent {
          text-align: center;
          font-family: ${fonts.body};
          color: ${colors.coffeeDark};
          min-height: 1.4em;
          opacity: 0; transform: translateY(-6px);
          transition: opacity 0.4s ease, transform 0.4s ease;
          font-size: 0.95rem;
        }
        .contact-sent.is-visible { opacity: 1; transform: translateY(0); }

        /* social icons */
        .contact-icon {
          width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          border: 1px solid rgba(201,160,99,0.5);
          color: ${colors.gold};
          transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
        }
        .contact-icon:hover {
          background-color: ${colors.gold};
          color: ${colors.espresso};
          transform: translateY(-3px);
        }

        /* reveal */
        .contact-reveal {
          opacity: 0; transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .contact-reveal.is-visible { opacity: 1; transform: translateY(0); }
        .contact-reveal-delay { transition-delay: 0.15s; }

        @media (max-width:767px) { .contact-section { padding: 4rem 0; } }
        @media (prefers-reduced-motion: reduce) {
          .contact-reveal,.contact-sent {
            transition: none !important; opacity: 1 !important; transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
