import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import pic5 from "../images/pod1.jpg";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";
import useReveal from "../hooks/useReveal";

const foundations = [
  "Operating Systems",
  "Data Structures",
  "Data Communications",
  "Networking",
  "Research Methods",
  "Data Science",
  "Mathematical Computing",
  "Machine Learning",
];

const timeline = [
  {
    period: "Nov 2025 to Jan 2026",
    role: "Web Developer",
    org: "West Nile Education Trust Fund",
    icon: "🌍",
  },
  {
    period: "Mar to Aug 2025",
    role: "Full Stack Developer",
    org: "Asili Yamama Generation Care",
    icon: "💻",
  },
  {
    period: "2025",
    role: "Full Stack Developer",
    org: "Nutriblend Haven (Rasmus Pharmaceuticals)",
    icon: "⚕️",
  },
  {
    period: "2025",
    role: "App Dev Contributor",
    org: "Youth KeY Series App",
    icon: "📱",
  },
  {
    period: "2025",
    role: "Team Contributor",
    org: "QSS WorkPulse (React)",
    icon: "⚡",
  },
];

const About = () => {
  const { colors } = useTheme();
  const [textRef, textVisible] = useReveal();
  const [imgRef, imgVisible] = useReveal();
  const [timeRef, timeVisible] = useReveal();

  return (
    <Container className="py-5 about-wrap">
      {/* ── intro row ── */}
      <Row className="align-items-center mb-5">
        {/* text */}
        <Col
          xs={12} md={6}
          className={`mb-4 mb-md-0 about-reveal ${textVisible ? "is-visible" : ""}`}
          ref={textRef}
        >
          <span className="about-eyebrow">About</span>
          <h2 className="about-heading">About Me</h2>

          <div className="about-card">
            <p className="about-copy">
              I'm <strong>Nyaburu Margret Daniela</strong>, a full stack developer and
              aspiring data analyst studying for a Diploma in Computer Science &amp;
              Entrepreneurship at the{" "}
              <strong style={{ color: colors.coffee }}>
                Women's Institute of Technology and Innovation (WITI)
              </strong>
              , Kampala, where I've built a strong foundation in web development,
              data science, and software engineering.
            </p>
            <p className="about-copy">
              I build across the full stack with React and Next.js on the front end and
              Django and Flask on the back end. I've shipped live websites for
              nonprofits, healthcare platforms, and youth organisations. My analytical
              side comes from a grounding in core CS: I don't just build applications,
              I like understanding why they work the way they do.
            </p>
          </div>

          <div className="about-chips">
            {foundations.map((item) => (
              <span key={item} className="about-chip">{item}</span>
            ))}
          </div>
        </Col>

        {/* portrait */}
        <Col
          xs={12} md={6}
          className={`text-center about-reveal about-reveal-delay ${imgVisible ? "is-visible" : ""}`}
          ref={imgRef}
        >
          <div className="about-portrait-wrap">
            <img
              src={pic5}
              alt="Nyaburu Margret Daniela"
              className="img-fluid rounded-circle shadow about-img"
            />
            <div className="about-tag">
              Diploma in Computer Science
              <span>WITI · 2024 to 2026</span>
            </div>
          </div>
        </Col>
      </Row>

      {/* ── experience timeline ── */}
      <div
        ref={timeRef}
        className={`about-timeline-wrap about-reveal ${timeVisible ? "is-visible" : ""}`}
      >
        <h3 className="timeline-heading">Experience</h3>
        <div className="timeline">
          {timeline.map((item, i) => (
            <div
              key={i}
              className="tl-item"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="tl-icon">{item.icon}</div>
              <div className="tl-body">
                <span className="tl-period">{item.period}</span>
                <strong className="tl-role">{item.role}</strong>
                <span className="tl-org">{item.org}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .about-wrap { max-width: 1100px; }

        .about-eyebrow {
          display: inline-block;
          font-family: ${fonts.mono};
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: ${colors.coffee};
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 999px;
          padding: 0.25rem 0.8rem;
          margin-bottom: 0.5rem;
        }

        .about-heading {
          position: relative;
          display: inline-block;
          color: ${colors.espresso};
          font-family: ${fonts.display};
          font-weight: 700;
          font-size: clamp(1.9rem, 4vw, 2.4rem);
          padding-bottom: 8px;
          margin-bottom: 1.2rem;
          cursor: default;
        }
        .about-heading::after {
          content: "";
          position: absolute;
          left: 0; bottom: 0;
          height: 3px; width: 50%;
          background: ${colors.gold};
          border-radius: 2px;
          transition: width 0.4s ease;
        }
        .about-heading:hover::after { width: 100%; }

        .about-card {
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 8px;
          padding: 1.6rem 1.8rem;
          position: relative;
          margin-bottom: 1.2rem;
        }
        .about-card::before {
          content: "";
          position: absolute;
          top: -10px; left: 28px;
          width: 46px; height: 18px;
          background: rgba(201,160,99,0.3);
          border: 1px solid rgba(201,160,99,0.5);
          transform: rotate(-3deg);
          border-radius: 2px;
        }

        .about-copy {
          font-family: ${fonts.body};
          color: ${colors.espresso};
          font-size: 1.02rem;
          line-height: 1.72;
          margin-bottom: 0.9rem;
        }
        .about-copy:last-child { margin-bottom: 0; }

        .about-chips {
          display: flex; flex-wrap: wrap; gap: 0.5rem;
        }
        .about-chip {
          font-family: ${fonts.mono};
          font-size: 0.74rem;
          color: ${colors.coffeeDark};
          background: transparent;
          border: 1px solid ${colors.caramel};
          border-radius: 999px;
          padding: 0.3rem 0.8rem;
          transition: background 0.2s, color 0.2s;
        }
        .about-chip:hover {
          background: ${colors.coffee};
          color: ${colors.cream};
          border-color: ${colors.coffee};
        }

        /* Portrait */
        .about-portrait-wrap { position: relative; display: inline-block; }
        .about-img {
          height: min(400px, 75vw); width: min(400px, 75vw);
          object-fit: cover;
          border: 5px solid ${colors.cream};
          outline: 1px solid ${colors.oatDeep};
          transition: transform 0.4s ease;
        }
        .about-img:hover { transform: scale(1.03) rotate(-1deg); }

        .about-tag {
          position: absolute;
          bottom: 8px; left: 50%;
          transform: translateX(-50%) rotate(-2deg);
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          box-shadow: 0 6px 18px rgba(58,36,21,0.14);
          padding: 0.5rem 1.1rem;
          font-family: ${fonts.mono};
          font-size: 0.68rem;
          text-align: center;
          color: ${colors.espresso};
          white-space: nowrap;
          line-height: 1.6;
          border-radius: 4px;
        }
        .about-tag span { display: block; color: ${colors.caramel}; margin-top: 2px; }

        /* Timeline */
        .about-timeline-wrap { margin-top: 1rem; }
        .timeline-heading {
          font-family: ${fonts.display};
          font-weight: 700;
          font-size: 1.5rem;
          color: ${colors.espresso};
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 8px;
        }
        .timeline-heading::after {
          content: "";
          position: absolute;
          left: 0; bottom: 0;
          height: 3px; width: 60px;
          background: ${colors.gold};
          border-radius: 2px;
        }

        .timeline {
          display: flex; flex-direction: column; gap: 0;
          border-left: 2px solid ${colors.oatDeep};
          padding-left: 1.5rem;
          margin-left: 0.5rem;
        }

        .tl-item {
          display: flex; gap: 1rem;
          position: relative;
          padding-bottom: 1.6rem;
        }
        .tl-item::before {
          content: "";
          position: absolute;
          left: -1.65rem; top: 0.3rem;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: ${colors.coffee};
          border: 2px solid ${colors.cream};
        }

        .tl-icon {
          font-size: 1.3rem;
          flex-shrink: 0;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 8px;
        }

        .tl-body {
          display: flex; flex-direction: column; gap: 2px;
        }
        .tl-period {
          font-family: ${fonts.mono};
          font-size: 0.72rem;
          color: ${colors.caramel};
          letter-spacing: 0.04em;
        }
        .tl-role {
          font-family: ${fonts.body};
          font-size: 0.98rem;
          color: ${colors.espresso};
          font-weight: 600;
        }
        .tl-org {
          font-family: ${fonts.body};
          font-size: 0.88rem;
          color: ${colors.coffee};
        }

        /* Reveal */
        .about-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .about-reveal.is-visible { opacity: 1; transform: translateY(0); }
        .about-reveal-delay { transition-delay: 0.15s; }
      `}</style>
    </Container>
  );
};

export default About;
