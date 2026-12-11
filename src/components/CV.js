import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";
import { downloadCV } from "../utils/downloadCV";

/* ─────────────────────────────────────────────
   CV DATA  (matches the IT Officer CV supplied)
───────────────────────────────────────────── */
const CV_DATA = {
  name: "Nyaburu Margret Daniela",
  title: "Web Designer & Full Stack Developer",
  contact: {
    location: "Kitintale, Kampala, Uganda",
    phone: "+256 767 724 297",
    email: "danielamargret6@gmail.com",
    github: "github.com/MargretDaniela",
    linkedin: "https://www.linkedin.com/in/margret-daniela-613ab5336/",
  },
  summary:
    "Web Designer and Full Stack Developer with a Diploma in Computer Science & Entrepreneurship (graduating December 2026) and hands-on experience designing, administering and maintaining live websites for nonprofit and development-focused organisations. Skilled in React, Next.js, Django, Flask and Flutter, with graphic design and digital content skills in Canva, Figma and Adobe Illustrator. Strong at troubleshooting site issues, keeping sites modern, responsive and user-friendly, and delivering multiple projects on deadline. Trained in research methods and comfortable supporting digital data management.",
  skills: [
    {
      category: "Web Design & Admin",
      items:
        "Website Design, Administration & Maintenance, Responsive Web Design, UI/UX Design, Troubleshooting, Performance & Usability Improvements",
    },
    {
      category: "WordPress / CMS",
      items: "WordPress (Intermediate): site building, page & content management",
    },
    {
      category: "Graphic Design & Content",
      items: "Canva, Adobe Illustrator, Figma, Graphic Design, Digital Content Creation",
    },
    {
      category: "Frontend",
      items: "HTML5, CSS3, JavaScript, React, Next.js, Tailwind CSS",
    },
    {
      category: "Backend & Mobile",
      items:
        "Python, Django, Flask, Laravel (Intermediate), Flutter (Dart), API & CLI Development",
    },
    {
      category: "Databases",
      items: "MySQL, PostgreSQL, XAMPP, Database Design & Management",
    },
    {
      category: "Data & Research",
      items:
        "Research Methods, Data Science (Intermediate), Machine Learning (Basics), Mathematical Computing",
    },
    {
      category: "CS Foundations",
      items:
        "Operating Systems, Data Structures, Data Communications, Networking, Computer Hardware, Ethics",
    },
    {
      category: "Professional",
      items:
        "Written Communication, Teamwork, Entrepreneurship, Teaching & Mentoring, Multi-project Delivery, Business Reporting & Record-Keeping",
    },
  ],
  experience: [
    {
      role: "Web Developer",
      org: "West Nile Education Trust Fund",
      link: "wnetf.com",
      period: "Nov 2025 to Jan 2026",
      points: [
        "Developed, maintained and updated the organisation's website, improving UI/UX design and overall functionality for stakeholders and users.",
        "Contributed to feature optimisation, usability improvements and site performance.",
      ],
    },
    {
      role: "Web System Developer (Full Stack) & IT Personnel",
      org: "Asili Yamama Generation Care Ltd, Kampala",
      link: "asiliyama.org",
      period: "Mar 2025 to Aug 2025",
      points: [
        "Designed and built the asiliyama.org website end to end: UI layouts, page structure and backend features including an admin dashboard for staff.",
        "Served as IT Personnel: supported IT systems, managed administrator access, and carried out ongoing website maintenance.",
        "Strengthened the organisation's digital presence for donors, caregivers and volunteers, supporting day-to-day digital operations.",
      ],
    },
    {
      role: "Full Stack Developer",
      org: "Nutriblend Haven (Rasmus Pharmaceuticals)",
      link: "rasmuspharmaceuticals.com",
      period: "2025",
      points: [
        "Collaborated with a team to develop and launch the Nutriblend Haven platform.",
        "Built frontend components, page structure and responsive layouts, improving the overall user experience.",
      ],
    },
    {
      role: "App Development Contributor",
      org: "Youth KeY Series App",
      link: "",
      period: "2025",
      points: [
        "Contributed to a youth-focused mobile application, now live, using Django and Flutter.",
        "Supported UI design, feature development and system functionality across the app.",
      ],
    },
    {
      role: "Team Contributor",
      org: "QSS WorkPulse (React)",
      link: "",
      period: "2025",
      points: [
        "Built daily client sign-off and dispute flow, invoice report with CSV export, and a pace forecast with catch-up alerts for a React-based shift productivity tracking app.",
        "Wrote and passed logic tests for forecast and invoice calculations; ran full browser walkthrough with no JavaScript errors.",
      ],
    },
    {
      role: "Primary Tutor",
      org: "God's Love Primary School",
      link: "",
      period: "Sep 2023 to Jan 2024",
      points: [
        "Taught Science and Mathematics to primary learners, supporting academic improvement and learner confidence.",
      ],
    },
  ],
  projects: [
    { name: "Asili Yamama Generation Care", detail: "Full stack nonprofit website with admin dashboard and contact management", link: "asiliyama.org" },
    { name: "West Nile Education Trust Fund", detail: "Website development, maintenance and UI/UX improvements", link: "wnetf.com" },
    { name: "Nutriblend Haven", detail: "Team-built healthcare platform with responsive frontend components", link: "rasmuspharmaceuticals.com" },
    { name: "QSS WorkPulse", detail: "React productivity tracker with sign-off flow, invoice report and pace forecast", link: "" },
    { name: "Youth KeY Series App", detail: "Live youth-focused mobile app built with Django and Flutter", link: "" },
    { name: "Book Management System", detail: "CRUD system for book records with database design and backend logic", link: "github.com/MargretDaniela/BOOK-MGT-SYSTEM" },
    { name: "Personal Portfolio", detail: "Developer portfolio showcasing projects, skills and experience", link: "updated-danielas-portfolio.vercel.app" },
  ],
  education: [
    {
      degree: "Diploma in Computer Science & Entrepreneurship",
      school: "Women's Institute of Technology and Innovation (WITI), Kampala, Uganda",
      period: "2024 to Dec 2026 (expected)",
      notes: [
        "Relevant coursework: Web Design & Development, Graphics Design, Research Methods, Python Programming & Flask, Database Management, Data Science, Mathematical Computing, Computer Applications, Entrepreneurship, Communication Skills, Operating Systems, Data Communications, Networking, Computer Hardware.",
      ],
    },
    {
      degree: "Advanced Level Education",
      school: "Hope Boarding Senior Secondary School",
      period: "2023 to 2024",
      notes: [],
    },
    {
      degree: "Ordinary Level Education",
      school: "Standard High School, Zzana, Entebbe, Uganda",
      period: "2018 to 2020",
      notes: [],
    },
  ],
  references: [
    { name: "Akongo Dorothy", role: "Executive Director, Asili Yamama Generation Care Ltd", email: "akongodorothy@gmail.com", phone: "+256 782 446 763" },
    { name: "Atuhaire Tisha", role: "Executive Director, Tisha Homemades", email: "atuhairetisha78@gmail.com", phone: "+256 704 022 025" },
    { name: "Turinawe Boaz", role: "Deputy Headteacher, God's Love Primary School", email: "turinaweboaz36@gmail.com", phone: "" },
  ],
};

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
const CV = () => {
  const { colors } = useTheme();
  const printRef = useRef(null);

  const handleDownload = () => {
    downloadCV();
  };

  return (
    <>
      {/* ── print-only styles injected globally ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        /* ── screen wrapper ── */
        .cv-page {
          background: ${colors.cream};
          min-height: 100vh;
          padding: 2rem 1rem 4rem;
        }

        /* back bar */
        .cv-topbar {
          max-width: 860px;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .cv-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: ${fonts.body};
          font-size: 0.9rem;
          font-weight: 600;
          color: ${colors.coffee};
          text-decoration: none;
          border: 1px solid ${colors.oatDeep};
          background: ${colors.oat};
          border-radius: 999px;
          padding: 0.45rem 1rem;
          transition: background 0.2s, transform 0.2s;
        }
        .cv-back:hover {
          background: ${colors.oatDeep};
          color: ${colors.coffeeDark};
          transform: translateX(-2px);
        }
        .cv-dl-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: ${fonts.body};
          font-size: 0.9rem;
          font-weight: 600;
          color: ${colors.cream};
          background: ${colors.coffee};
          border: none;
          border-radius: 999px;
          padding: 0.45rem 1.2rem;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .cv-dl-btn:hover {
          background: ${colors.coffeeDark};
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(78,47,25,0.28);
        }

        /* ── paper ── */
        .cv-paper {
          max-width: 860px;
          margin: 0 auto;
          background: #fff;
          border: 1px solid ${colors.oatDeep};
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(58,36,21,0.12);
        }

        /* header band */
        .cv-header {
          background: ${colors.espresso};
          color: #fff;
          padding: 2.5rem 2.5rem 2rem;
        }
        .cv-name {
          font-family: ${fonts.display};
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          margin: 0 0 0.2rem;
          color: #fff;
        }
        .cv-title-line {
          font-family: ${fonts.mono};
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${colors.gold};
          margin-bottom: 1.2rem;
        }
        .cv-contact-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.5rem;
        }
        .cv-contact-item {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          color: rgba(255,255,255,0.8);
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .cv-contact-item a {
          color: ${colors.gold};
          text-decoration: none;
        }

        /* body layout */
        .cv-body {
          display: grid;
          grid-template-columns: 1fr 2fr;
          align-items: start;
        }

        /* left sidebar */
        .cv-sidebar {
          background: #FAF5EE;
          border-right: 1px solid ${colors.oatDeep};
          padding: 2rem 1.5rem;
        }
        /* main column */
        .cv-main {
          padding: 2rem 2.2rem;
        }

        /* section heading */
        .cv-section-title {
          font-family: ${fonts.display};
          font-size: 0.95rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: ${colors.espresso};
          border-bottom: 2px solid ${colors.gold};
          padding-bottom: 5px;
          margin: 0 0 1rem;
        }
        .cv-section + .cv-section { margin-top: 1.75rem; }

        /* summary */
        .cv-summary-text {
          font-family: ${fonts.body};
          font-size: 0.85rem;
          line-height: 1.65;
          color: #3A2415;
        }

        /* skill rows */
        .cv-skill-row {
          margin-bottom: 0.65rem;
        }
        .cv-skill-cat {
          font-family: ${fonts.body};
          font-size: 0.78rem;
          font-weight: 700;
          color: ${colors.coffee};
          margin-bottom: 2px;
        }
        .cv-skill-items {
          font-family: ${fonts.body};
          font-size: 0.78rem;
          color: #3A2415;
          line-height: 1.5;
        }

        /* experience */
        .cv-exp-item { margin-bottom: 1.4rem; }
        .cv-exp-role {
          font-family: ${fonts.body};
          font-size: 0.92rem;
          font-weight: 700;
          color: ${colors.espresso};
          margin-bottom: 1px;
        }
        .cv-exp-meta {
          font-family: ${fonts.mono};
          font-size: 0.72rem;
          color: ${colors.caramel};
          margin-bottom: 0.4rem;
        }
        .cv-exp-meta a {
          color: ${colors.coffee};
          text-decoration: none;
        }
        .cv-exp-points {
          margin: 0;
          padding-left: 1.1rem;
        }
        .cv-exp-points li {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          line-height: 1.6;
          color: #3A2415;
          margin-bottom: 3px;
        }

        /* projects table */
        .cv-proj-row {
          display: flex;
          gap: 0.75rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid ${colors.oatDeep};
        }
        .cv-proj-row:last-child { border-bottom: none; }
        .cv-proj-name {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          font-weight: 700;
          color: ${colors.coffee};
          min-width: 170px;
          flex-shrink: 0;
        }
        .cv-proj-detail {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          color: #3A2415;
          line-height: 1.5;
        }
        .cv-proj-link {
          font-family: ${fonts.mono};
          font-size: 0.7rem;
          color: ${colors.caramel};
          display: block;
        }

        /* education */
        .cv-edu-item { margin-bottom: 1rem; }
        .cv-edu-degree {
          font-family: ${fonts.body};
          font-size: 0.88rem;
          font-weight: 700;
          color: ${colors.espresso};
        }
        .cv-edu-school {
          font-family: ${fonts.body};
          font-size: 0.8rem;
          color: ${colors.coffee};
          font-style: italic;
        }
        .cv-edu-period {
          font-family: ${fonts.mono};
          font-size: 0.72rem;
          color: ${colors.caramel};
          margin-bottom: 3px;
        }
        .cv-edu-note {
          font-family: ${fonts.body};
          font-size: 0.78rem;
          color: #3A2415;
          line-height: 1.55;
          margin: 0;
          padding-left: 1rem;
        }

        /* references */
        .cv-ref-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
        }
        .cv-ref-item {}
        .cv-ref-name {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          font-weight: 700;
          color: ${colors.espresso};
        }
        .cv-ref-role {
          font-family: ${fonts.body};
          font-size: 0.75rem;
          color: ${colors.coffee};
          line-height: 1.4;
          margin-bottom: 2px;
        }
        .cv-ref-contact {
          font-family: ${fonts.mono};
          font-size: 0.7rem;
          color: ${colors.caramel};
          line-height: 1.5;
        }

        /* ── PRINT STYLES ── */
        @media print {
          @page {
            size: A4;
            margin: 10mm 12mm;
          }
          .cv-topbar { display: none !important; }
          .cv-page { padding: 0 !important; background: #fff !important; }
          .cv-paper {
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            max-width: 100% !important;
          }
          .cv-body { grid-template-columns: 220px 1fr; }
          .cv-name { font-size: 1.6rem; }
          .cv-header { padding: 1.5rem 1.8rem 1.2rem; }
          .cv-sidebar { padding: 1.4rem 1.2rem; }
          .cv-main { padding: 1.4rem 1.6rem; }
          /* keep section titles on same page as first item */
          .cv-section-title { page-break-after: avoid; }
          .cv-exp-item { page-break-inside: avoid; }
        }

        /* responsive screen */
        @media (max-width: 700px) {
          .cv-body { grid-template-columns: 1fr; }
          .cv-sidebar { border-right: none; border-bottom: 1px solid ${colors.oatDeep}; }
          .cv-ref-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="cv-page">
        {/* top action bar */}
        <div className="cv-topbar">
          <Link to="/" className="cv-back">
            ← Back to Portfolio
          </Link>
          <button className="cv-dl-btn" onClick={handleDownload}>
            ⬇ Download PDF
          </button>
        </div>

        {/* CV paper */}
        <div className="cv-paper" ref={printRef}>
          {/* header */}
          <div className="cv-header">
            <h1 className="cv-name">{CV_DATA.name}</h1>
            <p className="cv-title-line">{CV_DATA.title}</p>
            <div className="cv-contact-row">
              <span className="cv-contact-item">📍 {CV_DATA.contact.location}</span>
              <span className="cv-contact-item">📱 {CV_DATA.contact.phone}</span>
              <span className="cv-contact-item">
                ✉️ <a href={`mailto:${CV_DATA.contact.email}`}>{CV_DATA.contact.email}</a>
              </span>
              <span className="cv-contact-item">
                💻 <a href={`https://${CV_DATA.contact.github}`} target="_blank" rel="noreferrer">{CV_DATA.contact.github}</a>
              </span>
              <span className="cv-contact-item">
                🔗 <a href={`https://${CV_DATA.contact.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a>
              </span>
            </div>
          </div>

          <div className="cv-body">
            {/* ── SIDEBAR ── */}
            <div className="cv-sidebar">
              {/* Summary */}
              <div className="cv-section">
                <h2 className="cv-section-title">Profile</h2>
                <p className="cv-summary-text">{CV_DATA.summary}</p>
              </div>

              {/* Skills */}
              <div className="cv-section">
                <h2 className="cv-section-title">Core Skills</h2>
                {CV_DATA.skills.map((s) => (
                  <div className="cv-skill-row" key={s.category}>
                    <div className="cv-skill-cat">{s.category}</div>
                    <div className="cv-skill-items">{s.items}</div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="cv-section">
                <h2 className="cv-section-title">Education</h2>
                {CV_DATA.education.map((e, i) => (
                  <div className="cv-edu-item" key={i}>
                    <div className="cv-edu-degree">{e.degree}</div>
                    <div className="cv-edu-school">{e.school}</div>
                    <div className="cv-edu-period">{e.period}</div>
                    {e.notes.map((n, ni) => (
                      <p className="cv-edu-note" key={ni}>{n}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* ── MAIN ── */}
            <div className="cv-main">
              {/* Experience */}
              <div className="cv-section">
                <h2 className="cv-section-title">Professional Experience</h2>
                {CV_DATA.experience.map((exp, i) => (
                  <div className="cv-exp-item" key={i}>
                    <div className="cv-exp-role">{exp.role}</div>
                    <div className="cv-exp-meta">
                      {exp.link
                        ? <a href={`https://${exp.link}`} target="_blank" rel="noreferrer">{exp.org}</a>
                        : exp.org
                      }
                      {" · "}{exp.period}
                    </div>
                    <ul className="cv-exp-points">
                      {exp.points.map((pt, pi) => <li key={pi}>{pt}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div className="cv-section">
                <h2 className="cv-section-title">Selected Projects</h2>
                {CV_DATA.projects.map((p, i) => (
                  <div className="cv-proj-row" key={i}>
                    <div>
                      <div className="cv-proj-name">{p.name}</div>
                      {p.link && <span className="cv-proj-link">{p.link}</span>}
                    </div>
                    <div className="cv-proj-detail">{p.detail}</div>
                  </div>
                ))}
              </div>

              {/* References */}
              <div className="cv-section">
                <h2 className="cv-section-title">References</h2>
                <div className="cv-ref-grid">
                  {CV_DATA.references.map((r, i) => (
                    <div className="cv-ref-item" key={i}>
                      <div className="cv-ref-name">{r.name}</div>
                      <div className="cv-ref-role">{r.role}</div>
                      <div className="cv-ref-contact">
                        {r.email}<br />{r.phone}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CV;
