/**
 * Generates a self-contained, print-ready HTML CV and triggers a
 * browser file download named "Nyaburu Margret Daniela CV.html".
 *
 * Opening the downloaded file in any browser and choosing
 * File → Print → Save as PDF produces a clean A4 PDF.
 */
export function downloadCV() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Nyaburu Margret Daniela CV</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', sans-serif;
    background: #F7F0E4;
    color: #3A2415;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .paper {
    max-width: 860px;
    margin: 24px auto;
    background: #fff;
    border: 1px solid #DDCBA4;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 8px 32px rgba(58,36,21,0.14);
  }

  /* ── header ── */
  .cv-header {
    background: #3A2415;
    color: #fff;
    padding: 2.2rem 2.4rem 1.8rem;
  }
  .cv-name {
    font-family: 'Fraunces', Georgia, serif;
    font-size: 1.9rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 3px;
  }
  .cv-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #C9A063;
    margin-bottom: 1rem;
  }
  .cv-contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.4rem;
  }
  .cv-contact {
    font-family: 'Inter', sans-serif;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.78);
  }
  .cv-contact a { color: #C9A063; text-decoration: none; }

  /* ── body grid ── */
  .cv-body {
    display: grid;
    grid-template-columns: 230px 1fr;
  }

  .cv-sidebar {
    background: #FAF5EE;
    border-right: 1px solid #DDCBA4;
    padding: 1.8rem 1.4rem;
  }
  .cv-main {
    padding: 1.8rem 2rem;
  }

  /* ── section ── */
  .section { margin-bottom: 1.6rem; }
  .section:last-child { margin-bottom: 0; }

  .section-title {
    font-family: 'Fraunces', Georgia, serif;
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #3A2415;
    border-bottom: 2px solid #C9A063;
    padding-bottom: 4px;
    margin-bottom: 0.9rem;
  }

  /* summary */
  .summary {
    font-size: 0.8rem;
    line-height: 1.65;
    color: #3A2415;
  }

  /* skills */
  .skill-row { margin-bottom: 0.6rem; }
  .skill-cat {
    font-size: 0.75rem;
    font-weight: 700;
    color: #6B4226;
    margin-bottom: 1px;
  }
  .skill-items {
    font-size: 0.75rem;
    line-height: 1.5;
    color: #3A2415;
  }

  /* experience */
  .exp-item { margin-bottom: 1.2rem; }
  .exp-role {
    font-size: 0.88rem;
    font-weight: 700;
    color: #3A2415;
    margin-bottom: 1px;
  }
  .exp-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: #A9713C;
    margin-bottom: 5px;
  }
  .exp-meta a { color: #6B4226; text-decoration: none; }
  .exp-points {
    padding-left: 1rem;
  }
  .exp-points li {
    font-size: 0.8rem;
    line-height: 1.6;
    color: #3A2415;
    margin-bottom: 2px;
  }

  /* projects */
  .proj-row {
    display: flex;
    gap: 0.75rem;
    padding: 0.45rem 0;
    border-bottom: 1px solid #DDCBA4;
  }
  .proj-row:last-child { border-bottom: none; }
  .proj-name {
    font-size: 0.8rem;
    font-weight: 700;
    color: #6B4226;
    min-width: 165px;
    flex-shrink: 0;
  }
  .proj-link {
    display: block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem;
    color: #A9713C;
  }
  .proj-detail {
    font-size: 0.8rem;
    line-height: 1.5;
    color: #3A2415;
  }

  /* education */
  .edu-item { margin-bottom: 0.9rem; }
  .edu-degree {
    font-size: 0.84rem;
    font-weight: 700;
    color: #3A2415;
  }
  .edu-school {
    font-size: 0.78rem;
    color: #6B4226;
    font-style: italic;
  }
  .edu-period {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: #A9713C;
    margin-bottom: 2px;
  }
  .edu-note {
    font-size: 0.76rem;
    line-height: 1.55;
    color: #3A2415;
    padding-left: 0.9rem;
    margin-top: 2px;
  }

  /* references */
  .ref-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.75rem;
  }
  .ref-name {
    font-size: 0.8rem;
    font-weight: 700;
    color: #3A2415;
  }
  .ref-role {
    font-size: 0.74rem;
    color: #6B4226;
    line-height: 1.4;
  }
  .ref-contact {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem;
    color: #A9713C;
    line-height: 1.5;
  }

  /* ── print ── */
  @media print {
    @page { size: A4; margin: 10mm 12mm; }
    body { background: #fff; }
    .paper { margin: 0; border: none; border-radius: 0; box-shadow: none; max-width: 100%; }
    .section-title { page-break-after: avoid; }
    .exp-item { page-break-inside: avoid; }
  }
</style>
</head>
<body>
<div class="paper">

  <!-- HEADER -->
  <div class="cv-header">
    <div class="cv-name">Nyaburu Margret Daniela</div>
    <div class="cv-title">Web Designer &amp; Full Stack Developer</div>
    <div class="cv-contacts">
      <span class="cv-contact">&#128205; Kitintale, Kampala, Uganda</span>
      <span class="cv-contact">&#128241; +256 767 724 297</span>
      <span class="cv-contact">&#9993; <a href="mailto:danielamargret6@gmail.com">danielamargret6@gmail.com</a></span>
      <span class="cv-contact">&#128187; <a href="https://github.com/MargretDaniela">github.com/MargretDaniela</a></span>
      <span class="cv-contact">&#128279; <a href="https://www.linkedin.com/in/margret-daniela-613ab5336/">LinkedIn</a></span>
    </div>
  </div>

  <!-- BODY -->
  <div class="cv-body">

    <!-- SIDEBAR -->
    <div class="cv-sidebar">

      <div class="section">
        <div class="section-title">Profile</div>
        <p class="summary">Web Designer and Full Stack Developer with a Diploma in Computer Science &amp; Entrepreneurship (graduating December 2026) and hands-on experience designing, administering and maintaining live websites for nonprofit and development-focused organisations. Skilled in React, Next.js, Django, Flask and Flutter, with graphic design and digital content skills in Canva, Figma and Adobe Illustrator. Strong at troubleshooting site issues, keeping sites modern, responsive and user-friendly, and delivering multiple projects on deadline. Trained in research methods and comfortable supporting digital data management.</p>
      </div>

      <div class="section">
        <div class="section-title">Core Skills</div>
        <div class="skill-row"><div class="skill-cat">Web Design &amp; Admin</div><div class="skill-items">Website Design, Administration &amp; Maintenance, Responsive Web Design, UI/UX Design, Troubleshooting, Performance &amp; Usability Improvements</div></div>
        <div class="skill-row"><div class="skill-cat">WordPress / CMS</div><div class="skill-items">WordPress (Intermediate): site building, page &amp; content management</div></div>
        <div class="skill-row"><div class="skill-cat">Graphic Design &amp; Content</div><div class="skill-items">Canva, Adobe Illustrator, Figma, Graphic Design, Digital Content Creation</div></div>
        <div class="skill-row"><div class="skill-cat">Frontend</div><div class="skill-items">HTML5, CSS3, JavaScript, React, Next.js, Tailwind CSS</div></div>
        <div class="skill-row"><div class="skill-cat">Backend &amp; Mobile</div><div class="skill-items">Python, Django, Flask, Laravel (Intermediate), Flutter (Dart), API &amp; CLI Development</div></div>
        <div class="skill-row"><div class="skill-cat">Databases</div><div class="skill-items">MySQL, PostgreSQL, XAMPP, Database Design &amp; Management</div></div>
        <div class="skill-row"><div class="skill-cat">Data &amp; Research</div><div class="skill-items">Research Methods, Data Science (Intermediate), Machine Learning (Basics), Mathematical Computing</div></div>
        <div class="skill-row"><div class="skill-cat">CS Foundations</div><div class="skill-items">Operating Systems, Data Structures, Data Communications, Networking, Computer Hardware, Ethics</div></div>
        <div class="skill-row"><div class="skill-cat">Professional</div><div class="skill-items">Written Communication, Teamwork, Entrepreneurship, Teaching &amp; Mentoring, Multi-project Delivery, Business Reporting &amp; Record-Keeping</div></div>
      </div>

      <div class="section">
        <div class="section-title">Education</div>
        <div class="edu-item">
          <div class="edu-degree">Diploma in Computer Science &amp; Entrepreneurship</div>
          <div class="edu-school">Women's Institute of Technology and Innovation (WITI), Kampala</div>
          <div class="edu-period">2024 to Dec 2026 (expected)</div>
          <p class="edu-note">Coursework: Web Design &amp; Development, Graphics Design, Research Methods, Python &amp; Flask, Database Management, Data Science, Mathematical Computing, Computer Applications, Entrepreneurship, Communication Skills, Operating Systems, Data Communications, Networking, Computer Hardware.</p>
        </div>
        <div class="edu-item">
          <div class="edu-degree">Advanced Level Education</div>
          <div class="edu-school">Hope Boarding Senior Secondary School</div>
          <div class="edu-period">2023 to 2024</div>
        </div>
        <div class="edu-item">
          <div class="edu-degree">Ordinary Level Education</div>
          <div class="edu-school">Standard High School, Zzana, Entebbe, Uganda</div>
          <div class="edu-period">2018 to 2020</div>
        </div>
      </div>

    </div><!-- /sidebar -->

    <!-- MAIN -->
    <div class="cv-main">

      <div class="section">
        <div class="section-title">Professional Experience</div>

        <div class="exp-item">
          <div class="exp-role">Web Developer</div>
          <div class="exp-meta"><a href="https://wnetf.com">West Nile Education Trust Fund</a> &middot; Nov 2025 to Jan 2026</div>
          <ul class="exp-points">
            <li>Developed, maintained and updated the organisation's website, improving UI/UX design and overall functionality for stakeholders and users.</li>
            <li>Contributed to feature optimisation, usability improvements and site performance.</li>
          </ul>
        </div>

        <div class="exp-item">
          <div class="exp-role">Web System Developer (Full Stack) &amp; IT Personnel</div>
          <div class="exp-meta"><a href="https://asiliyama.org">Asili Yamama Generation Care Ltd, Kampala</a> &middot; Mar 2025 to Aug 2025</div>
          <ul class="exp-points">
            <li>Designed and built the asiliyama.org website end to end: UI layouts, page structure and backend features including an admin dashboard for staff to manage content and messages.</li>
            <li>Served as IT Personnel: supported IT systems, managed administrator access, and carried out ongoing website maintenance and troubleshooting.</li>
            <li>Strengthened the organisation's digital presence for donors, caregivers and volunteers, supporting day-to-day digital operations.</li>
          </ul>
        </div>

        <div class="exp-item">
          <div class="exp-role">Full Stack Developer</div>
          <div class="exp-meta"><a href="https://rasmuspharmaceuticals.com">Nutriblend Haven (Rasmus Pharmaceuticals)</a> &middot; 2025</div>
          <ul class="exp-points">
            <li>Collaborated with a team to develop and launch the Nutriblend Haven platform.</li>
            <li>Built frontend components, page structure and responsive layouts, improving the overall user experience.</li>
          </ul>
        </div>

        <div class="exp-item">
          <div class="exp-role">App Development Contributor</div>
          <div class="exp-meta">Youth KeY Series App &middot; 2025</div>
          <ul class="exp-points">
            <li>Contributed to a youth-focused mobile application, now live, using Django and Flutter.</li>
            <li>Supported UI design, feature development and system functionality across the app.</li>
          </ul>
        </div>

        <div class="exp-item">
          <div class="exp-role">Team Contributor</div>
          <div class="exp-meta">QSS WorkPulse (React) &middot; 2025</div>
          <ul class="exp-points">
            <li>Built daily client sign-off and dispute flow, invoice report with CSV export, and a pace forecast with catch-up alerts for a React-based shift productivity tracking app.</li>
            <li>Wrote and passed logic tests for forecast and invoice calculations; ran full browser walkthrough with no JavaScript errors.</li>
          </ul>
        </div>

        <div class="exp-item">
          <div class="exp-role">Primary Tutor</div>
          <div class="exp-meta">God's Love Primary School &middot; Sep 2023 to Jan 2024</div>
          <ul class="exp-points">
            <li>Taught Science and Mathematics to primary learners, supporting academic improvement and learner confidence.</li>
          </ul>
        </div>

      </div>

      <div class="section">
        <div class="section-title">Projects</div>
        <div class="proj-row"><div><div class="proj-name">Asili Yamama Generation Care</div><span class="proj-link">asiliyama.org</span></div><div class="proj-detail">Full stack nonprofit website with admin dashboard and contact management</div></div>
        <div class="proj-row"><div><div class="proj-name">West Nile Education Trust Fund</div><span class="proj-link">wnetf.com</span></div><div class="proj-detail">Website development, maintenance and UI/UX improvements</div></div>
        <div class="proj-row"><div><div class="proj-name">Nutriblend Haven</div><span class="proj-link">rasmuspharmaceuticals.com</span></div><div class="proj-detail">Team-built healthcare platform with responsive frontend components</div></div>
        <div class="proj-row"><div><div class="proj-name">QSS WorkPulse</div></div><div class="proj-detail">React productivity tracker with sign-off flow, invoice report and pace forecast</div></div>
        <div class="proj-row"><div><div class="proj-name">Youth KeY Series App</div></div><div class="proj-detail">Live youth-focused mobile app built with Django and Flutter</div></div>
        <div class="proj-row"><div><div class="proj-name">Book Management System</div><span class="proj-link">github.com/MargretDaniela</span></div><div class="proj-detail">CRUD system for book records with database design and backend logic</div></div>
        <div class="proj-row"><div><div class="proj-name">Personal Portfolio</div><span class="proj-link">updated-danielas-portfolio.vercel.app</span></div><div class="proj-detail">Developer portfolio showcasing projects, skills and experience</div></div>
      </div>

      <div class="section">
        <div class="section-title">References</div>
        <div class="ref-grid">
          <div><div class="ref-name">Akongo Dorothy</div><div class="ref-role">Executive Director, Asili Yamama Generation Care Ltd</div><div class="ref-contact">akongodorothy@gmail.com<br/>+256 782 446 763</div></div>
          <div><div class="ref-name">Atuhaire Tisha</div><div class="ref-role">Executive Director, Tisha Homemades</div><div class="ref-contact">atuhairetisha78@gmail.com<br/>+256 704 022 025</div></div>
          <div><div class="ref-name">Turinawe Boaz</div><div class="ref-role">Deputy Headteacher, God's Love Primary School</div><div class="ref-contact">turinaweboaz36@gmail.com</div></div>
        </div>
      </div>

    </div><!-- /main -->
  </div><!-- /body -->
</div><!-- /paper -->
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "Nyaburu Margret Daniela CV.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
