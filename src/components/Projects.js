import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";

import HomePage    from "../images/HomeImage.jpeg";
import MyPortfolio from "../images/MyPortfolios.png";
import book        from "../images/Book.jpeg";
import AuthorsDb   from "../images/Author.jpeg";
import Nutriblend  from "../images/Nutriblend haven.png";
import Wnetf       from "../images/wnetf.png";

const projects = [
  {
    id: 1,
    title: "Asili Yamama Generation Care",
    description:
      "Full stack nonprofit website built end to end with UI layouts, page structure, and backend features supporting donors, caregivers, and volunteers across Uganda.",
    img: HomePage,
    tags: ["Full-Stack", "Nonprofit", "Django"],
    link: "http://asiliyama.org/",
    featured: true,
  },
  {
    id: 2,
    title: "West Nile Education Trust Fund",
    description:
      "Developed and maintained the organisation's website improving UI/UX design, feature optimisation, and overall system performance for stakeholders.",
    img: Wnetf,
    tags: ["Web Dev", "UI/UX", "Maintenance"],
    link: "https://wnetf.com/",
  },
  {
    id: 3,
    title: "Nutriblend Haven",
    description:
      "Collaborated with a team to build and launch the Nutriblend Haven healthcare platform with frontend components, responsive layouts, and overall UX improvements.",
    img: Nutriblend,
    tags: ["Frontend", "React", "Team Project"],
    link: "https://rasmuspharmaceuticals.com/",
  },
  {
    id: 4,
    title: "QSS WorkPulse",
    description:
      "React app for shift productivity tracking where supervisors log team output and clients see green, amber or red status. Added daily sign-off and dispute flow, invoice report with CSV export, and a pace forecast with catch-up alerts.",
    img: null,
    tags: ["React", "Team Project", "Productivity"],
    link: "https://github.com/MargretDaniela",
    featured: true,
  },
  {
    id: 5,
    title: "Youth KeY Series App",
    description:
      "Contributed to a live youth-focused mobile application with UI design, feature development, and system functionality using Django and Flutter.",
    img: null,
    tags: ["Flutter", "Django", "Mobile"],
    link: "https://github.com/MargretDaniela",
  },
  {
    id: 6,
    title: "Book Management System",
    description:
      "CRUD-based system for managing book records covering database design, backend logic, and clean system structuring.",
    img: book,
    tags: ["Backend", "CRUD", "MySQL"],
    link: "https://github.com/MargretDaniela/BOOK-MGT-SYSTEM.git",
  },
  {
    id: 7,
    title: "Authors API",
    description:
      "REST API providing structured access to authors data, books, and profiles built with Django REST Framework.",
    img: AuthorsDb,
    tags: ["REST API", "Django", "Backend"],
    link: "https://github.com/MargretDaniela/MY_API.git",
  },
  {
    id: 8,
    title: "Personal Portfolio",
    description:
      "This portfolio designed and built with React showcasing my projects, skills, and journey as a developer.",
    img: MyPortfolio,
    tags: ["React", "Design", "Open Source"],
    link: "https://updated-danielas-portfolio.vercel.app/",
  },
];

const initials = (title) =>
  title.split(" ").slice(0,2).map((w) => w[0]).join("").toUpperCase();

/* colour pairs for placeholder gradient backgrounds */
const GRADIENTS = [
  ["#8B4513","#C9A063"],
  ["#6B4226","#D9B48C"],
  ["#4E2F19","#A9713C"],
  ["#3A2415","#8B4513"],
];

const Projects = () => {
  const { colors } = useTheme();
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pref) { setVisible(true); return; }
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`projects-section${visible ? " in-view" : ""}`}>
      <style>{`
        .projects-section {
          background: ${colors.cream};
          padding: 6rem 0;
        }
        .projects-heading-wrap { text-align: center; margin-bottom: 3.5rem; }

        .projects-label {
          font-family: ${fonts.mono};
          letter-spacing: 3px; text-transform: uppercase;
          font-size: 0.75rem; color: ${colors.caramel};
          display: block; margin-bottom: 0.5rem;
          opacity: 0; transform: translateY(10px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .projects-heading {
          position: relative; display: inline-block;
          color: ${colors.espresso};
          font-family: ${fonts.display};
          font-weight: 700; font-size: clamp(1.9rem,4vw,2.4rem);
          padding-bottom: 10px;
          opacity: 0; transform: translateY(16px);
          transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
        }
        .projects-heading::after {
          content: "";
          position: absolute; left: 50%; bottom: 0;
          height: 3px; width: 60px;
          background: ${colors.coffee};
          transform: translateX(-50%);
          border-radius: 2px;
          transition: width 0.5s ease 0.3s;
        }
        .projects-section.in-view .projects-label,
        .projects-section.in-view .projects-heading { opacity: 1; transform: translateY(0); }
        .projects-section.in-view .projects-heading::after { width: 110px; }

        /* card */
        .project-card {
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 16px;
          overflow: hidden;
          height: 100%;
          display: flex; flex-direction: column;
          box-shadow: 0 4px 14px rgba(62,42,30,0.07);
          transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
          opacity: 0; transform: translateY(28px);
          position: relative;
        }
        .projects-section.in-view .project-card {
          opacity: 1; transform: translateY(0);
          transition: opacity 0.6s ease var(--d,0s),
                      transform 0.6s ease var(--d,0s),
                      box-shadow 0.4s ease, border-color 0.4s ease;
        }
        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(62,42,30,0.17);
          border-color: ${colors.caramel};
        }

        .project-featured-badge {
          position: absolute;
          top: 12px; right: 12px;
          background: ${colors.coffee};
          color: ${colors.cream};
          font-family: ${fonts.mono};
          font-size: 0.62rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 0.25rem 0.65rem;
          border-radius: 999px;
          z-index: 2;
        }

        .project-media {
          position: relative;
          width: 100%; height: 185px;
          overflow: hidden;
          display: flex; align-items: center; justify-content: center;
        }
        .project-media img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.6s ease;
        }
        .project-card:hover .project-media img { transform: scale(1.08); }
        .project-media-fallback {
          color: rgba(255,255,255,0.88);
          font-family: ${fonts.display};
          font-weight: 700; font-size: 2rem;
          letter-spacing: 2px;
        }

        .project-body {
          padding: 1.5rem;
          display: flex; flex-direction: column; flex: 1;
        }
        .project-title {
          color: ${colors.espresso};
          font-family: ${fonts.display};
          font-weight: 700; font-size: 1.12rem;
          margin-bottom: 0.6rem;
        }
        .project-description {
          color: ${colors.espresso};
          opacity: 0.8;
          font-family: ${fonts.body};
          font-size: 0.9rem; line-height: 1.55;
          margin-bottom: 1rem; flex: 1;
        }
        .project-tags {
          display: flex; flex-wrap: wrap; gap: 0.4rem;
          margin-bottom: 1.1rem;
        }
        .project-tag {
          font-size: 0.72rem;
          font-family: ${fonts.mono};
          color: ${colors.coffeeDark};
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          border-radius: 999px;
          padding: 0.22rem 0.65rem;
        }
        .project-link {
          align-self: flex-start;
          display: inline-flex; align-items: center; gap: 0.4rem;
          background: ${colors.coffee};
          color: ${colors.cream};
          text-decoration: none;
          font-family: ${fonts.body};
          font-size: 0.87rem; font-weight: 600;
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          transition: background 0.3s ease, transform 0.3s ease, gap 0.3s ease;
        }
        .project-link:hover {
          background: ${colors.coffeeDark};
          color: ${colors.cream};
          gap: 0.65rem;
          transform: translateX(2px);
        }

        @media (max-width:767px) {
          .projects-section { padding: 4rem 0; }
          .project-media { height: 155px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .projects-label,.projects-heading,.projects-heading::after,
          .project-card,.project-media img,.project-link {
            transition: none !important;
            opacity: 1 !important; transform: none !important;
          }
        }
      `}</style>

      <Container>
        <div className="projects-heading-wrap">
          <span className="projects-label"> selected work</span>
          <h2 className="projects-heading">My Projects</h2>
        </div>

        <Row className="g-4">
          {projects.map((project, i) => {
            const [g1, g2] = GRADIENTS[i % GRADIENTS.length];
            return (
              <Col md={6} lg={4} key={project.id}>
                <div className="project-card" style={{ "--d": `${i * 0.07}s` }}>
                  {project.featured && (
                    <span className="project-featured-badge">⭐ Featured</span>
                  )}
                  <div
                    className="project-media"
                    style={!project.img ? { background: `linear-gradient(135deg,${g1},${g2})` } : {}}
                  >
                    {project.img ? (
                      <img src={project.img} alt={project.title} />
                    ) : (
                      <span className="project-media-fallback">{initials(project.title)}</span>
                    )}
                  </div>
                  <div className="project-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span className="project-tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project →
                    </a>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
