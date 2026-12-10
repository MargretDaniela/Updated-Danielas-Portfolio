import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import pic3 from "../images/prof.jpg";
import { fonts } from "../theme";
import { useTheme } from "../context/ThemeContext";
import { downloadCV } from "../utils/downloadCV";

const NAV_LINKS = [
  { to: "/",        label: "Home" },
  { to: "/about",   label: "About" },
  { to: "/skills",  label: "Skills" },
  { to: "/projects",label: "Projects" },
  { to: "/contact", label: "Contact" },
  { to: "/cv",      label: "View CV" },
];

const Navbar = () => {
  const location = useLocation();
  const { colors, mode, toggleTheme } = useTheme();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .dp-navbar {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          z-index: 1000;
          background: ${mode === "dark" ? "rgba(31,22,16,0.82)" : "rgba(247,240,228,0.82)"};
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid transparent;
          transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .dp-navbar--scrolled {
          background: ${colors.cream};
          box-shadow: 0 8px 28px rgba(0,0,0,0.12);
          border-bottom-color: ${colors.oatDeep};
        }
        .dp-navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 32px;
          position: relative;
        }
        .dp-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .dp-brand img {
          height: 44px; width: 44px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid ${colors.coffee};
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .dp-brand:hover img {
          transform: scale(1.08) rotate(-4deg);
          box-shadow: 0 6px 18px rgba(107,66,38,0.35);
        }
        .dp-brand-text {
          font-family: ${fonts.display};
          font-size: 1rem;
          font-weight: 700;
          color: ${colors.espresso};
          line-height: 1.1;
        }
        .dp-brand-sub {
          display: block;
          font-family: ${fonts.mono};
          font-size: 0.6rem;
          color: ${colors.caramel};
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .dp-navbar__links--desktop {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .dp-navlink {
          position: relative;
          font-family: ${fonts.body};
          font-size: 15px;
          font-weight: 500;
          color: ${colors.espresso};
          text-decoration: none;
          padding: 6px 2px;
          transition: color 0.25s ease;
        }
        .dp-navlink::after {
          content: "";
          position: absolute;
          left: 0; bottom: 0;
          width: 0; height: 2px;
          background: ${colors.gold};
          transition: width 0.3s ease;
          border-radius: 2px;
        }
        .dp-navlink:hover, .dp-navlink.is-active { color: ${colors.coffee}; }
        .dp-navlink:hover::after, .dp-navlink.is-active::after { width: 100%; }

        .dp-nav-actions { display: flex; align-items: center; gap: 10px; }

        .dp-theme-btn {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1px solid ${colors.oatDeep};
          background: ${colors.oat};
          color: ${colors.espresso};
          font-size: 1rem;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .dp-theme-btn:hover { background: ${colors.oatDeep}; transform: rotate(20deg); }

        .dp-cv-btn {
          font-family: ${fonts.body};
          font-size: 14px;
          font-weight: 600;
          color: ${colors.cream};
          background: ${colors.coffee};
          border: none;
          border-radius: 999px;
          padding: 9px 20px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .dp-cv-btn:hover {
          background: ${colors.coffeeDark};
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(78,47,25,0.3);
        }

        .dp-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 36px; height: 36px;
          background: none; border: none;
          cursor: pointer; padding: 0;
        }
        .dp-hamburger span {
          display: block; height: 2px; width: 100%;
          background: ${colors.espresso};
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .dp-hamburger.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .dp-hamburger.is-open span:nth-child(2) { opacity: 0; }
        .dp-hamburger.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .dp-mobile-menu {
          display: none;
          flex-direction: column;
          position: absolute;
          top: 100%; left: 0;
          width: 100%;
          background: ${colors.cream};
          overflow: hidden;
          max-height: 0;
          padding: 0 28px;
          box-shadow: 0 12px 24px rgba(58,36,21,0.12);
          transition: max-height 0.45s ease, padding 0.45s ease;
        }
        .dp-mobile-menu.is-open { max-height: 560px; padding: 10px 28px 26px; }

        .dp-mobile-link {
          font-family: ${fonts.body};
          font-size: 17px; font-weight: 600;
          color: ${colors.espresso};
          text-decoration: none;
          padding: 13px 0;
          border-bottom: 1px solid ${colors.oatDeep};
          opacity: 0; transform: translateY(-8px);
          transition: opacity 0.35s ease, transform 0.35s ease, color 0.25s ease;
        }
        .dp-mobile-menu.is-open .dp-mobile-link { opacity: 1; transform: translateY(0); }
        .dp-mobile-link.is-active, .dp-mobile-link:hover { color: ${colors.coffee}; }

        .dp-cv-btn--mobile {
          margin-top: 16px; width: 100%;
          opacity: 0; transform: translateY(-8px);
          transition: opacity 0.35s ease, transform 0.35s ease, background 0.25s ease;
          justify-content: center;
        }
        .dp-mobile-menu.is-open .dp-cv-btn--mobile { opacity: 1; transform: translateY(0); }

        .dp-overlay {
          position: fixed; inset: 0;
          background: rgba(58,36,21,0.35);
          z-index: 900;
        }

        @media (max-width: 991px) {
          .dp-navbar__links--desktop { display: none; }
          .dp-hamburger { display: flex; }
          .dp-mobile-menu { display: flex; }
          .dp-theme-btn { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .dp-navbar, .dp-brand img, .dp-navlink, .dp-navlink::after,
          .dp-cv-btn, .dp-hamburger span, .dp-mobile-menu,
          .dp-mobile-link, .dp-cv-btn--mobile, .dp-theme-btn {
            transition: none !important;
          }
        }
      `}</style>

      <header className={`dp-navbar ${scrolled ? "dp-navbar--scrolled" : ""}`}>
        <div className="dp-navbar__inner">

          <Link to="/" className="dp-brand" aria-label="Go to home">
            <img src={pic3} alt="Daniela" />
            <span className="dp-brand-text">
              Daniela
              <span className="dp-brand-sub">Full Stack Developer</span>
            </span>
          </Link>

          <nav className="dp-navbar__links--desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`dp-navlink ${isActive(link.to) ? "is-active" : ""}`}
                aria-current={isActive(link.to) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="dp-nav-actions">
            <button className="dp-theme-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
              {mode === "dark" ? "☀️" : "🌙"}
            </button>
            <button className="dp-cv-btn" onClick={downloadCV}>
              ⬇ Download CV
            </button>
            <button
              className={`dp-hamburger ${menuOpen ? "is-open" : ""}`}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>

          <div className={`dp-mobile-menu ${menuOpen ? "is-open" : ""}`}>
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                className={`dp-mobile-link ${isActive(link.to) ? "is-active" : ""}`}
                style={{ transitionDelay: menuOpen ? `${i * 0.05}s` : "0s" }}
                aria-current={isActive(link.to) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <button
              className="dp-cv-btn dp-cv-btn--mobile"
              style={{ transitionDelay: menuOpen ? `${NAV_LINKS.length * 0.05}s` : "0s" }}
              onClick={downloadCV}
            >
              ⬇ Download CV
            </button>
            <button
              onClick={toggleTheme}
              style={{
                marginTop: "12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: fonts.body,
                fontSize: "14px",
                color: colors.coffee,
                textAlign: "left",
                paddingBottom: "8px",
              }}
            >
              {mode === "dark" ? "☀️ Light mode" : "🌙 Dark mode"}
            </button>
          </div>

        </div>
      </header>

      {menuOpen && <div className="dp-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
};

export default Navbar;
