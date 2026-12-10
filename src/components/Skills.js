import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";

/* skill bars shown prominently (like the CodeCraft reference) */
const topSkills = [
  { name: "HTML5 / CSS3",   pct: 92, icon: "🎨" },
  { name: "JavaScript",     pct: 85, icon: "⚡" },
  { name: "React",          pct: 82, icon: "⚛️" },
  { name: "Python / Django",pct: 88, icon: "🐍" },
  { name: "Next.js",        pct: 75, icon: "▲" },
  { name: "Flutter / Dart", pct: 72, icon: "📱" },
  { name: "SQL / MySQL",    pct: 80, icon: "🗄️" },
  { name: "Figma / UI/UX",  pct: 78, icon: "🖌️" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: ["Python", "Flask", "Django", "Laravel", "REST APIs", "CLI Development"],
  },
  {
    title: "Mobile",
    icon: "📱",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["MySQL", "PostgreSQL", "SQL", "XAMPP", "Database Design"],
  },
  {
    title: "Design & Tools",
    icon: "🛠️",
    skills: ["Figma", "Adobe Illustrator", "Canva", "Git", "GitHub", "WordPress (CMS)"],
  },
  {
    title: "Data & Research",
    icon: "📊",
    skills: ["Data Science", "Research Methods", "Machine Learning (basics)", "Mathematical Computing"],
  },
];

const softSkills = [
  { icon: "🤝", label: "Teamwork" },
  { icon: "🧠", label: "Problem-Solving" },
  { icon: "🌱", label: "Adaptability" },
  { icon: "⏳", label: "Time Management" },
  { icon: "⭐", label: "Leadership" },
  { icon: "✍️", label: "Communication" },
];

/* animated bar */
const SkillBar = ({ name, pct, icon, animate, colors }) => (
  <div className="sbar-row">
    <div className="sbar-top">
      <span className="sbar-icon">{icon}</span>
      <span className="sbar-name">{name}</span>
      <span className="sbar-pct">{pct}%</span>
    </div>
    <div className="sbar-track">
      <div
        className="sbar-fill"
        style={{
          width: animate ? `${pct}%` : "0%",
          background: `linear-gradient(90deg, ${colors.coffee}, ${colors.gold})`,
        }}
      />
    </div>
  </div>
);

const Skills = () => {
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
      { threshold: 0.1 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`skills-section${visible ? " in-view" : ""}`}>
      <style>{`
        .skills-section {
          background: ${colors.oat};
          padding: 6rem 0;
        }

        .skills-heading-wrap { text-align: center; margin-bottom: 3.5rem; }

        .skills-label {
          font-family: ${fonts.mono};
          letter-spacing: 3px; text-transform: uppercase;
          font-size: 0.75rem; color: ${colors.caramel};
          display: inline-block; margin-bottom: 0.5rem;
          opacity: 0; transform: translateY(10px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .skills-heading {
          position: relative; display: inline-block;
          color: ${colors.espresso};
          font-family: ${fonts.display};
          font-weight: 700; font-size: clamp(1.9rem,4vw,2.4rem);
          padding-bottom: 10px;
          opacity: 0; transform: translateY(16px);
          transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
        }
        .skills-heading::after {
          content: "";
          position: absolute; left: 50%; bottom: 0;
          height: 3px; width: 60px;
          background: ${colors.coffee};
          transform: translateX(-50%);
          border-radius: 2px;
          transition: width 0.5s ease 0.3s;
        }
        .skills-section.in-view .skills-label,
        .skills-section.in-view .skills-heading { opacity: 1; transform: translateY(0); }
        .skills-section.in-view .skills-heading::after { width: 110px; }

        /* ── skill bars ── */
        .sbars-wrap { margin-bottom: 3.5rem; }

        .sbar-row {
          margin-bottom: 1.2rem;
          opacity: 0; transform: translateY(16px);
          transition: opacity 0.5s ease var(--d,0s), transform 0.5s ease var(--d,0s);
        }
        .skills-section.in-view .sbar-row { opacity: 1; transform: translateY(0); }

        .sbar-top {
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 6px;
        }
        .sbar-icon { font-size: 1rem; }
        .sbar-name {
          flex: 1;
          font-family: ${fonts.body};
          font-size: 0.9rem; font-weight: 500;
          color: ${colors.espresso};
        }
        .sbar-pct {
          font-family: ${fonts.mono};
          font-size: 0.8rem; color: ${colors.caramel};
        }
        .sbar-track {
          height: 6px; border-radius: 999px;
          background: ${colors.oatDeep};
          overflow: hidden;
        }
        .sbar-fill {
          height: 100%; border-radius: 999px;
          transition: width 1.1s cubic-bezier(0.25,0.8,0.25,1) var(--d,0s);
        }

        /* ── skill cards ── */
        .skill-card {
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          border-radius: 14px;
          padding: 1.6rem 1.4rem;
          height: 100%;
          box-shadow: 0 4px 14px rgba(62,42,30,0.06);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          opacity: 0; transform: translateY(24px);
        }
        .skills-section.in-view .skill-card {
          opacity: 1; transform: translateY(0);
          transition: opacity 0.6s ease var(--d,0s),
                      transform 0.6s ease var(--d,0s),
                      box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .skill-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(62,42,30,0.14);
          border-color: ${colors.caramel};
        }
        .skill-card-header {
          display: flex; align-items: center; gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .skill-card-icon {
          font-size: 1.3rem;
          width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          background: ${colors.oat};
          border-radius: 10px;
        }
        .skill-card-title {
          color: ${colors.espresso};
          font-family: ${fonts.display};
          font-weight: 700; font-size: 1.1rem; margin: 0;
        }
        .skill-pills { display: flex; flex-wrap: wrap; gap: 0.45rem; }
        .skill-pill {
          font-size: 0.8rem;
          font-family: ${fonts.mono};
          color: ${colors.coffeeDark};
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 999px;
          padding: 0.3rem 0.8rem;
          transition: background 0.22s ease, color 0.22s ease, transform 0.22s ease;
        }
        .skill-pill:hover {
          background: ${colors.coffee};
          color: ${colors.cream};
          border-color: ${colors.coffee};
          transform: translateY(-2px);
        }

        /* ── soft skills ── */
        .soft-title {
          text-align: center;
          font-family: ${fonts.display};
          font-weight: 700; font-size: 1.3rem;
          color: ${colors.espresso};
          margin: 3.5rem 0 1.75rem;
        }
        .soft-chip {
          background: ${colors.cream};
          border: 1px solid ${colors.oatDeep};
          border-radius: 14px;
          padding: 1.1rem 0.75rem;
          display: flex; flex-direction: column;
          align-items: center; gap: 0.5rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          opacity: 0; transform: translateY(20px);
        }
        .skills-section.in-view .soft-chip {
          opacity: 1; transform: translateY(0);
          transition: opacity 0.55s ease var(--d,0s),
                      transform 0.55s ease var(--d,0s),
                      box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .soft-chip:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 22px rgba(62,42,30,0.12);
          border-color: ${colors.caramel};
        }
        .soft-icon { font-size: 1.6rem; }
        .soft-label {
          font-size: 0.84rem;
          color: ${colors.espresso};
          font-family: ${fonts.body};
          font-weight: 500;
        }

        @media (max-width:767px) {
          .skills-section { padding: 4rem 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .skills-label,.skills-heading,.skills-heading::after,
          .sbar-row,.sbar-fill,.skill-card,.soft-chip {
            transition: none !important; opacity: 1 !important;
            transform: none !important; width: auto !important;
          }
        }
      `}</style>

      <Container>
        <div className="skills-heading-wrap">
          <span className="skills-label"> what i work with</span>
          <h2 className="skills-heading">Skills</h2>
        </div>

        {/* ── Skill bars ── */}
        <div className="sbars-wrap">
          <Row className="g-4">
            {[topSkills.slice(0,4), topSkills.slice(4)].map((col, ci) => (
              <Col md={6} key={ci}>
                {col.map((s, i) => (
                  <SkillBar
                    key={s.name}
                    {...s}
                    animate={visible}
                    colors={colors}
                    style={{ "--d": `${(ci * 4 + i) * 0.07}s` }}
                  />
                ))}
              </Col>
            ))}
          </Row>
        </div>

        {/* ── Skill cards ── */}
        <Row className="g-4">
          {skillGroups.map((group, i) => (
            <Col md={6} lg={4} key={group.title}>
              <div className="skill-card" style={{ "--d": `${i * 0.08}s` }}>
                <div className="skill-card-header">
                  <span className="skill-card-icon">{group.icon}</span>
                  <h4 className="skill-card-title">{group.title}</h4>
                </div>
                <div className="skill-pills">
                  {group.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* ── Soft skills ── */}
        <h4 className="soft-title">How I Work</h4>
        <Row className="g-3">
          {softSkills.map((s, i) => (
            <Col xs={4} md={2} key={s.label}>
              <div className="soft-chip" style={{ "--d": `${0.4 + i * 0.07}s` }}>
                <span className="soft-icon">{s.icon}</span>
                <span className="soft-label">{s.label}</span>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
