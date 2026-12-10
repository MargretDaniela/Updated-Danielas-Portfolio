import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import pic6 from "../images/prof.jpg";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";

import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

/* ── animated counter ── */
const Counter = ({ target, suffix = "", duration = 1800 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const step = target / (duration / 16);
        let cur = 0;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { setCount(target); clearInterval(t); }
          else setCount(Math.floor(cur));
        }, 16);
      }
    }, { threshold: 0.5 });
    obs.observe(node);
    return () => obs.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ── typewriter ── */
const Typewriter = ({ phrases }) => {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[idx];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 70);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % phrases.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, idx, phrases]);

  return (
    <span>
      {text}
      <span className="tw-cursor">|</span>
    </span>
  );
};

const TECH_BADGES = ["React", "Next.js", "Django", "Flutter", "Flask", "Laravel", "Figma"];

const STATS = [
  { icon: "💼", value: 4, suffix: "+", label: "Live Projects" },
  { icon: "⚡", value: 3, suffix: "+", label: "Years Coding" },
  { icon: "🏆", value: 4, suffix: "+", label: "Live Products" },
  { icon: "🌍", value: 100, suffix: "%", label: "Client Satisfaction" },
];

const Home = () => {
  const { colors } = useTheme();

  return (
    <div id="home" style={{ backgroundColor: colors.cream }}>
      {/* ── HERO ── */}
      <Container
        fluid
        className="d-flex align-items-center justify-content-center home-hero"
        style={{ minHeight: "100vh", padding: "6rem 2rem 4rem" }}
      >
        <Row className="align-items-center w-100" style={{ maxWidth: "1140px", margin: "0 auto" }}>
          {/* Text */}
          <Col xs={12} md={6} className="mb-5 mb-md-0 hero-left">
            <span className="hero-eyebrow">
              &lt;/&gt; Full Stack Developer · Kampala, Uganda
            </span>

            <h1 className="hero-h1">
              Hi, I'm{" "}
              <span className="hero-name">
                Daniela
                <svg className="hero-underline" viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 12 C 40 4,90 16,130 7 S 190 3,218 10"
                    stroke={colors.gold} strokeWidth="4.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="hero-role">
              <Typewriter phrases={[
                "a Full Stack Developer.",
                "a UI/UX Designer.",
                "an aspiring Data Analyst.",
                "building for social impact.",
              ]} />
            </p>

            <p className="hero-blurb">
              I design and build web and mobile applications end to end from polished React
              interfaces to robust Django backends and I've shipped live products for nonprofits,
              healthcare, and youth organisations across Uganda.
            </p>

            {/* tech badges */}
            <div className="hero-badges">
              {TECH_BADGES.map((t) => (
                <span key={t} className="hero-badge">{t}</span>
              ))}
            </div>

            <div className="mt-4 d-flex gap-3 flex-wrap">
              <a href="#projects">
                <Button className="hbtn hbtn-solid">View My Work ↗</Button>
              </a>
              <a href="#contact">
                <Button className="hbtn hbtn-outline">Let's Connect</Button>
              </a>
            </div>
          </Col>

          {/* Portrait + code card */}
          <Col xs={12} md={6} className="text-center hero-right">
            <div className="hero-portrait-wrap">
              <svg className="hero-ring" viewBox="0 0 500 500" aria-hidden="true">
                <circle cx="250" cy="250" r="238" fill="none"
                  stroke={colors.oatDeep} strokeWidth="1.5" strokeDasharray="5 9" />
              </svg>
              <img src={pic6} alt="Nyaburu Margret Daniela" className="hero-img" />
              <div className="hero-stamp">
                <span>open to work</span>
              </div>

              {/* floating code card */}
              <div className="hero-code-card">
                <span className="hcc-dot hcc-red" /><span className="hcc-dot hcc-amber" /><span className="hcc-dot hcc-green" />
                <pre className="hcc-pre">{`const daniela = {
  role: "Full Stack Dev",
  stack: ["React","Django"],
  open: true,
};`}</pre>
              </div>
            </div>
          </Col>
        </Row>

        <a href="#about" className="hero-scroll" aria-label="Scroll down">
          <span />
        </a>
      </Container>

      {/* ── STATS STRIP ── */}
      <div className="stats-strip">
        <div className="stats-inner">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-num">
                <Counter target={s.value} suffix={s.suffix} />
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SECTIONS ── */}
      <section id="about"   className="py-5"><About /></section>
      <section id="skills"  className="py-5"><Skills /></section>
      <section id="projects" className="py-5"><Projects /></section>
      <section id="contact" className="py-5"><Contact /></section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Nyaburu Margret Daniela · Made with ♥ in Kampala</p>
      </footer>

      <style>{`
        /* ── Typewriter ── */
        .tw-cursor {
          display: inline-block;
          margin-left: 2px;
          color: ${colors.gold};
          animation: blink 1s step-end infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

        /* ── Hero ── */
        .home-hero { position: relative; overflow: hidden; }

        .hero-eyebrow {
          display: inline-block;
          font-family: ${fonts.mono};
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: ${colors.coffee};
          background: ${colors.oat};
          border: 1px solid ${colors.oatDeep};
          border-radius: 999px;
          padding: 0.3rem 0.9rem;
          margin-bottom: 1rem;
        }

        .hero-h1 {
          font-family: ${fonts.display};
          font-weight: 700;
          font-size: clamp(2.4rem, 5vw, 3.6rem);
          color: ${colors.espresso};
          line-height: 1.1;
          margin-bottom: 0.5rem;
        }

        .hero-name {
          position: relative;
          display: inline-block;
          color: ${colors.coffee};
        }
        .hero-underline {
          position: absolute;
          left: 0; bottom: -8px;
          width: 100%; height: 14px;
          stroke-dasharray: 380;
          stroke-dashoffset: 380;
          animation: draw-ul 1.1s ease-out 0.5s forwards;
        }
        @keyframes draw-ul { to { stroke-dashoffset: 0; } }

        .hero-role {
          font-family: ${fonts.mono};
          font-size: 1.15rem;
          color: ${colors.caramel};
          margin: 1rem 0 0.75rem;
          min-height: 1.8em;
        }

        .hero-blurb {
          font-family: ${fonts.body};
          font-size: 1.02rem;
          line-height: 1.65;
          color: ${colors.espresso};
          opacity: 0.85;
          max-width: 460px;
          margin-bottom: 1.25rem;
        }

        .hero-badges {
          display: flex; flex-wrap: wrap; gap: 0.45rem;
          margin-bottom: 0.5rem;
        }
        .hero-badge {
          font-family: ${fonts.mono};
          font-size: 0.75rem;
          color: ${colors.coffeeDark};
          border: 1px solid ${colors.oatDeep};
          border-radius: 6px;
          padding: 0.25rem 0.65rem;
          background: ${colors.oat};
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .hero-badge:hover {
          background: ${colors.coffee};
          color: ${colors.cream};
          border-color: ${colors.coffee};
        }

        /* Buttons */
        .hbtn {
          font-family: ${fonts.body} !important;
          border-radius: 999px !important;
          padding: 0.6rem 1.6rem !important;
          font-weight: 600 !important;
          font-size: 0.95rem !important;
          border-width: 2px !important;
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
        }
        .hbtn:hover { transform: translateY(-2px) !important; }
        .hbtn-solid {
          background-color: ${colors.coffee} !important;
          border-color: ${colors.coffee} !important;
          color: ${colors.cream} !important;
        }
        .hbtn-solid:hover {
          background-color: ${colors.coffeeDark} !important;
          border-color: ${colors.coffeeDark} !important;
          box-shadow: 0 10px 24px rgba(74,44,23,0.28) !important;
        }
        .hbtn-outline {
          background-color: transparent !important;
          border-color: ${colors.coffee} !important;
          color: ${colors.coffee} !important;
        }
        .hbtn-outline:hover {
          background-color: ${colors.oat} !important;
          box-shadow: 0 8px 20px rgba(74,44,23,0.14) !important;
        }

        /* Portrait */
        .hero-portrait-wrap {
          position: relative;
          display: inline-block;
          width: min(400px, 80vw);
          height: min(400px, 80vw);
        }
        .hero-ring {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          animation: spin-slow 42s linear infinite;
        }
        .hero-img {
          position: absolute;
          top: 7%; left: 7%;
          width: 86%; height: 86%;
          border-radius: 50%;
          object-fit: cover;
          border: 5px solid ${colors.cream};
          outline: 1px solid ${colors.oatDeep};
          transition: transform 0.4s ease;
        }
        .hero-img:hover { transform: scale(1.03) rotate(-1deg); }

        .hero-stamp {
          position: absolute;
          bottom: -4px; right: -4px;
          width: 88px; height: 88px;
          border: 2px dashed ${colors.coffee};
          border-radius: 50%;
          background: ${colors.cream};
          display: flex; align-items: center; justify-content: center;
          text-align: center;
          font-family: ${fonts.mono};
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: ${colors.coffee};
          line-height: 1.2;
          animation: spin-slow 28s linear infinite reverse;
          box-shadow: 0 4px 14px rgba(58,36,21,0.14);
        }

        /* floating code card */
        .hero-code-card {
          position: absolute;
          bottom: -24px; left: -32px;
          background: ${colors.espresso};
          border-radius: 10px;
          padding: 10px 14px 12px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.25);
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 6px;
          animation: float-card 4s ease-in-out infinite;
        }
        .hcc-pre {
          margin: 0;
          font-family: ${fonts.mono};
          font-size: 0.7rem;
          color: #d4b896;
          line-height: 1.55;
          white-space: pre;
        }
        .hcc-dot {
          display: inline-block;
          width: 8px; height: 8px;
          border-radius: 50%;
          margin-right: 4px;
        }
        .hcc-red   { background: #ff5f57; }
        .hcc-amber { background: #febc2e; }
        .hcc-green { background: #28c840; }
        @keyframes float-card {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }

        /* scroll cue */
        .hero-scroll {
          position: absolute;
          bottom: 28px; left: 50%;
          transform: translateX(-50%);
          width: 24px; height: 42px;
          border: 2px solid ${colors.coffee};
          border-radius: 14px;
          opacity: 0.6;
        }
        .hero-scroll span {
          position: absolute;
          top: 6px; left: 50%;
          transform: translateX(-50%);
          width: 4px; height: 8px;
          border-radius: 2px;
          background: ${colors.coffee};
          animation: scroll-cue 1.6s ease-in-out infinite;
        }
        @keyframes scroll-cue {
          0%   { opacity: 0; top: 6px; }
          30%  { opacity: 1; }
          100% { opacity: 0; top: 22px; }
        }

        /* fade-in animation for hero cols */
        .hero-left {
          opacity: 0; transform: translateY(20px);
          animation: fade-up 0.8s ease-out 0.1s forwards;
        }
        .hero-right {
          opacity: 0; transform: translateY(20px);
          animation: fade-up 0.8s ease-out 0.3s forwards;
        }
        @keyframes fade-up { to { opacity: 1; transform: translateY(0); } }

        /* ── Stats strip ── */
        .stats-strip {
          background: ${colors.oat};
          border-top: 1px solid ${colors.oatDeep};
          border-bottom: 1px solid ${colors.oatDeep};
          padding: 2rem 1rem;
        }
        .stats-inner {
          max-width: 900px; margin: 0 auto;
          display: flex; flex-wrap: wrap;
          justify-content: center; gap: 2.5rem;
        }
        .stat-item {
          display: flex; flex-direction: column;
          align-items: center; gap: 4px;
          min-width: 120px;
        }
        .stat-icon { font-size: 1.6rem; }
        .stat-num {
          font-family: ${fonts.display};
          font-size: 2.2rem; font-weight: 700;
          color: ${colors.coffee};
          line-height: 1;
        }
        .stat-label {
          font-family: ${fonts.body};
          font-size: 0.82rem;
          color: ${colors.espresso};
          opacity: 0.75;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* ── Footer ── */
        .site-footer {
          text-align: center;
          padding: 1.5rem 1rem;
          background: ${colors.oat};
          border-top: 1px solid ${colors.oatDeep};
          font-family: ${fonts.mono};
          font-size: 0.78rem;
          color: ${colors.espresso};
          opacity: 0.75;
        }

        @keyframes spin-slow { to { transform: rotate(360deg); } }

        @media (max-width: 768px) {
          .hero-code-card { display: none; }
          .hero-portrait-wrap { width: min(300px,80vw); height: min(300px,80vw); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-left, .hero-right, .hero-ring, .hero-stamp,
          .hero-scroll span, .hero-underline, .hero-code-card,
          .tw-cursor {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
