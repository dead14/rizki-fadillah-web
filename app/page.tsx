"use client";

import Image from "next/image";
import {
  BriefcaseBusiness,
  Download,
  Link2,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CopyButton } from "@/components/arc/copy-button/copy-button";

const roles = [
  "Pipeline Integrity Engineer",
  "Machine Learning Engineer",
  "Senior Product Designer",
];

const projects = [
  {
    id: "alignment",
    domain: "Pipeline integrity automation",
    title: "ILI Alignment Automation",
    metric: "2–3 weeks → 1–5 minutes",
    description:
      "Run-to-run alignment for historical and current ILI anomalies, handling odometer drift while preserving metal-loss records.",
    tags: ["Python", "Hungarian Algorithm", "DTW", "ILI data"],
    art: "pipeline",
  },
  {
    id: "b31g",
    domain: "Fitness-for-Service",
    title: "ASME B31G Python Engine",
    metric: "30,000+ ILI rows",
    description:
      "A Python-based calculation environment for large ILI datasets, built to make validation, visualization, and reporting more dependable than long spreadsheet formulas.",
    tags: ["ASME B31G", "Google Colab", "Data validation", "Reporting"],
    art: "chart",
  },
  {
    id: "integra",
    domain: "Knowledge engineering",
    title: "INTEGRA AI Assistant",
    metric: "Traceable technical answers",
    description:
      "An evolving AI assistant for asset integrity, corrosion, and inspection knowledge across standards, reports, and thickness data.",
    tags: ["RAG", "Asset integrity", "Knowledge base", "LLM"],
    art: "orb",
  },
  {
    id: "aura",
    domain: "Computer vision",
    title: "AURA Corrosion Vision",
    metric: "U-Net segmentation",
    description:
      "Deep-learning research for segmenting corrosion imagery, mapping affected areas, and calculating surface-damage percentage automatically.",
    tags: ["U-Net", "PyTorch", "Segmentation", "Corrosion"],
    art: "vision",
  },
  {
    id: "brands",
    domain: "Senior product design",
    title: "Halonala & Beautyland",
    metric: "Concept → operating brand",
    description:
      "End-to-end product and brand work covering research, identity, campaigns, e-commerce, launch, and operating touchpoints.",
    tags: ["Product R&D", "Brand system", "E-commerce", "Campaigns"],
    art: "product",
  },
  {
    id: "delivery",
    domain: "Software & product delivery",
    title: "Design to Production",
    metric: "2017 → present",
    description:
      "Cross-disciplinary delivery across software engineering, web applications, product design, analytics, and automation.",
    tags: ["Next.js", "React", "Django", "Laravel"],
    art: "interface",
  },
];

const experiences = [
  {
    period: "Nov 2025 — Present",
    role: "Assistant Pipeline Engineer",
    company: "PT Pertamina Hulu Mahakam",
    location: "Balikpapan, East Kalimantan",
    domain: "Pipeline integrity",
    bullets: [
      "Manage end-to-end onshore and offshore/subsea ILI activities using MFL, UT, and Caliper tools—from pre-job meetings and vendor coordination to alignment preparation and RUNCOMP analysis.",
      "Prepare Fitness-for-Service reports per ASME B31G and API 579, covering corrosion rate, remaining life, safe working pressure, and repair or monitoring recommendations.",
      "Perform ROW, riser, box-valve, and mechanical-clamp inspections; support strategies for non-piggable pipeline segments.",
      "Support PIMS implementation and RBI planning per API 580/581 while coordinating inspection work with operations and maintenance teams.",
    ],
  },
  {
    period: "Dec 2024 — Oct 2025",
    role: "Data Scientist",
    company: "Freelance · Self-Employed",
    location: "Samarinda, East Kalimantan",
    domain: "Data and AI",
    bullets: [
      "Developed applied machine-learning and deep-learning work for predictive maintenance, anomaly detection, and technical decision support.",
      "Built Python and SQL analytics workflows, dashboards, and data pipelines with Power BI and Tableau outputs.",
      "Connected engineering-domain problems with practical automation, including ILI data alignment and corrosion analysis.",
    ],
  },
  {
    period: "Dec 2022 — Dec 2024",
    role: "NDT Technician",
    company: "PT Radiant Utama Interinsco Tbk",
    location: "Balikpapan, East Kalimantan",
    domain: "Inspection and QA/QC",
    bullets: [
      "Led UT checks and lamination testing for 52-inch pipe fabrication and produced detailed material-integrity reports.",
      "Performed MT and PT inspection on fabricated components and assisted RT film shooting and darkroom operations.",
      "Executed NDT for heating coils, piping golden joints, piping, and tanks at the EPC Terminal RU-V Penajam Lawe-Lawe.",
      "Handled NDT work for the 52-inch Tanjung Jumlai onshore pipeline project against technical and quality requirements.",
    ],
  },
  {
    period: "2022 — 2025",
    role: "Product Designer / Brand Lead",
    company: "CV. Bungas Citra Borneo",
    location: "East Kalimantan, Indonesia",
    domain: "Product and brand",
    bullets: [
      "Built the Halonala online cosmetics brand from initial concept and campaign through launch and ongoing operation.",
      "Developed Beautyland from zero to launch through product research, brand development, and campaign design.",
    ],
  },
  {
    period: "Mar 2019 — Jul 2022",
    role: "Software Engineer",
    company: "Bristol Sport",
    location: "Bristol, United Kingdom",
    domain: "Software engineering",
    bullets: [
      "Worked in a software-engineering role supporting digital product and application delivery.",
      "Combined programming practice with an expanding product-design and data background.",
    ],
  },
  {
    period: "2020 — 2022",
    role: "Product Designer",
    company: "Promedika Mitra Utama",
    location: "Samarinda, East Kalimantan",
    domain: "Product design",
    bullets: [
      "Led product-design work alongside digital marketing and data-analysis responsibilities.",
      "Delivered branding, product development, and e-commerce campaign work.",
    ],
  },
  {
    period: "2020 — 2021",
    role: "Designer",
    company: "Nice To Meet You · Agency",
    location: "Remote",
    domain: "Design",
    bullets: ["Worked remotely on agency design delivery across client-facing creative work."],
  },
  {
    period: "2018 — 2020",
    role: "Product Designer",
    company: "Local Company",
    location: "Samarinda, East Kalimantan",
    domain: "Product R&D",
    bullets: [
      "Handled product design, product research and development, branding, and campaign work.",
    ],
  },
  {
    period: "2017 — Present",
    role: "Freelance Programmer",
    company: "Independent",
    location: "Indonesia · Remote",
    domain: "Software",
    bullets: [
      "Provide web and application development alongside design, brand, analytics, and automation work.",
      "Work across Next.js, React, Django, Laravel, Three.js, Tailwind CSS, n8n, and data tooling.",
    ],
  },
];

const capabilities = [
  {
    title: "Pipeline Integrity",
    items: ["ILI: MFL, UT & Caliper", "FFS: ASME B31G & API 579", "RBI: API 580 / 581", "PIMS & inspection planning", "ROW, riser, valve & clamp"],
  },
  {
    title: "Machine Learning",
    items: ["Predictive maintenance", "Anomaly detection", "Computer vision & U-Net", "RAG knowledge systems", "Data pipelines & BI"],
  },
  {
    title: "Product Design",
    items: ["Product research & R&D", "Brand identity systems", "E-commerce experiences", "UX strategy & prototyping", "Design-to-code delivery"],
  },
];

const stack = [
  ["python", "Python", "Data & automation"],
  ["scikitlearn", "Scikit-learn", "Applied ML"],
  ["tensorflow", "TensorFlow", "Deep learning"],
  ["powerbi", "Power BI", "Decision dashboards"],
  ["postgresql", "PostgreSQL", "Data systems"],
  ["nextjs", "Next.js", "Digital products"],
  ["react", "React", "Interfaces"],
  ["figma", "Figma", "Product design"],
];

function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setText(words[0]);
      return;
    }

    const target = words[wordIndex];
    let delay = deleting ? 32 : 62;

    if (!deleting && text === target) delay = 1500;
    if (deleting && text === "") delay = 260;

    const timer = window.setTimeout(() => {
      if (!deleting && text === target) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
        return;
      }
      setText(target.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function ProjectArt({ type }: { type: string }) {
  if (type === "pipeline") {
    return (
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <defs><linearGradient id="pipe-gradient" x1="0" x2="1"><stop stopColor="#252a29"/><stop offset=".5" stopColor="#e5ebe7"/><stop offset="1" stopColor="#313635"/></linearGradient></defs>
        <path d="M-35 320C130 150 175 154 330 255S575 295 755 70" fill="none" stroke="#090b0a" strokeWidth="148"/>
        <path d="M-35 320C130 150 175 154 330 255S575 295 755 70" fill="none" stroke="url(#pipe-gradient)" strokeWidth="112"/>
        <path d="M5 310C145 185 200 190 330 275S560 305 690 120" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="8 17" opacity=".74"/>
        <g fill="#b9f11c"><circle cx="145" cy="207" r="7"/><circle cx="349" cy="285" r="7"/><circle cx="560" cy="264" r="7"/></g>
      </svg>
    );
  }
  if (type === "chart") {
    return (
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <g stroke="#313633"><path d="M70 55v320M160 55v320M250 55v320M340 55v320M430 55v320M520 55v320M610 55v320"/><path d="M45 95h615M45 175h615M45 255h615M45 335h615"/></g>
        <path d="M45 322C125 300 125 258 195 270s83-130 142-98 93 86 143 15 98-96 180-26" fill="none" stroke="#eef2ee" strokeWidth="5"/>
        <path d="M45 350C105 327 153 316 205 302s89-83 145-61 90 47 141 15 100-60 169-27" fill="none" stroke="#b9f11c" strokeWidth="3" strokeDasharray="10 10"/>
        <text x="54" y="82" fill="#b9f11c" fontFamily="monospace" fontSize="20">30,000 ROWS / VALIDATED</text>
      </svg>
    );
  }
  if (type === "orb") {
    return (
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <defs><radialGradient id="orb-gradient"><stop stopColor="#f1f5f2"/><stop offset=".42" stopColor="#767d79"/><stop offset="1" stopColor="#111412"/></radialGradient></defs>
        <circle cx="350" cy="218" r="140" fill="url(#orb-gradient)"/><circle cx="350" cy="218" r="185" fill="none" stroke="#535b57" strokeDasharray="2 12"/><circle cx="350" cy="218" r="210" fill="none" stroke="#303532"/>
        <g fill="#b9f11c"><circle cx="350" cy="8" r="6"/><circle cx="532" cy="113" r="6"/><circle cx="168" cy="323" r="6"/></g>
        <g stroke="#b9f11c" opacity=".6"><path d="M350 8v70"/><path d="m532 113-62 37"/><path d="m168 323 62-37"/></g>
      </svg>
    );
  }
  if (type === "vision") {
    return (
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <defs><filter id="rough"><feTurbulence baseFrequency=".025" numOctaves="4" seed="4"/><feDisplacementMap in="SourceGraphic" scale="38"/></filter></defs>
        <rect x="112" y="44" width="476" height="350" rx="175" fill="#252a27" stroke="#59605b"/>
        <path d="M205 238c25-104 129-145 213-86 55 39 94 116 34 166-61 50-106-15-167 12-54 24-106-25-80-92Z" fill="#b9f11c" opacity=".85" filter="url(#rough)"/>
        <path d="M220 231c27-71 102-104 174-65 52 28 76 81 48 126" fill="none" stroke="#edf1ed" strokeWidth="3" strokeDasharray="8 9"/>
        <text x="350" y="420" textAnchor="middle" fill="#8d948f" fontFamily="monospace" fontSize="16">SEGMENT / MAP / QUANTIFY</text>
      </svg>
    );
  }
  if (type === "product") {
    return (
      <svg viewBox="0 0 700 440" aria-hidden="true">
        <defs><linearGradient id="product-gradient" x1="0" x2="1"><stop stopColor="#202422"/><stop offset=".52" stopColor="#f2f4f1"/><stop offset="1" stopColor="#303532"/></linearGradient></defs>
        <ellipse cx="350" cy="386" rx="220" ry="30" fill="#050606"/><path d="M260 88h180l34 275H226z" fill="url(#product-gradient)"/><rect x="286" y="42" width="128" height="72" rx="8" fill="#1a1d1b" stroke="#7a827d"/><rect x="260" y="160" width="180" height="105" fill="#111311" opacity=".82"/><text x="350" y="207" fill="#eef2ee" textAnchor="middle" fontSize="28" fontFamily="monospace">HALONALA</text><text x="350" y="238" fill="#b9f11c" textAnchor="middle" fontSize="12" fontFamily="monospace">ZERO TO ONE</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 700 440" aria-hidden="true">
      <rect x="92" y="54" width="516" height="330" rx="10" fill="#151816" stroke="#626963"/><rect x="92" y="54" width="516" height="45" rx="10" fill="#252a27"/><circle cx="120" cy="76" r="5" fill="#b9f11c"/><circle cx="138" cy="76" r="5" fill="#66706a"/><circle cx="156" cy="76" r="5" fill="#66706a"/><path d="M135 147h198M135 178h310M135 209h256M135 276h155M135 307h360" stroke="#e5e9e5" strokeWidth="8"/><path d="M135 240h390" stroke="#b9f11c" strokeWidth="4"/><rect x="470" y="130" width="88" height="86" fill="#2e342f" stroke="#6d756f"/>
    </svg>
  );
}

export default function Home() {
  const typedRole = useTypewriter(roles);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("--:--");
  const [activeSection, setActiveSection] = useState("work");
  const mainRef = useRef<HTMLElement>(null);

  const navItems = useMemo(
    () => [
      ["work", "Work"], ["about", "About"], ["experience", "Experience"],
      ["capabilities", "What I do"], ["stack", "Tech stack"], ["insights", "Insights"], ["contact", "Contact"],
    ],
    [],
  );

  useEffect(() => {
    const updateTime = () => setLocalTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) setActiveSection(top.target.id);
      },
      { rootMargin: "-20% 0px -65%", threshold: [0, 0.2, 0.5] },
    );
    navItems.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#work">Welcome to my world!</a>
        <nav className={`top-tabs ${mobileOpen ? "open" : ""}`} aria-label="Primary navigation">
          <a href="#work" onClick={() => setMobileOpen(false)}>rizki.info</a>
          <a href="#experience" onClick={() => setMobileOpen(false)}>career.log</a>
          <a href="#insights" onClick={() => setMobileOpen(false)}>notes.share</a>
        </nav>
        <div className="top-meta"><span className="status"><i /> Open to collaboration</span><span>Balikpapan, ID</span><span>My time {localTime}</span></div>
        <button className="menu-button" onClick={() => setMobileOpen((value) => !value)} aria-expanded={mobileOpen} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button>
      </header>

      <div className="shell">
        <aside className="profile-sidebar">
          <div className="profile-body">
            <div className="identity"><div className="avatar"><span>RF</span><i /></div><div><h1>M Nur Rizki<br />Fadillah</h1><p>3 disciplines · 1 practice</p></div></div>
            <p className="profile-copy">Pipeline integrity engineer with an NDT foundation, combining machine intelligence and senior product design to build reliable systems from field data to interface.</p>
            <ul className="facts">
              <li><BriefcaseBusiness /><span>Engineering · AI · Product</span></li>
              <li><MapPin /><span>Balikpapan, East Kalimantan</span></li>
              <li><Mail /><a href="mailto:rizkid39zyplack@gmail.com">rizkid39zyplack@gmail.com</a></li>
              <li><Link2 /><a href="https://www.linkedin.com/in/fadillahrizkhi" target="_blank" rel="noreferrer">linkedin.com/in/fadillahrizkhi</a></li>
            </ul>
            <a className="download-button" href="/rizki-fadillah-cv.pdf" download><span>Download CV</span><Download /></a>
            <div className="role-list">{roles.map((role, index) => <div key={role}><span>0{index + 1}</span>{role}</div>)}</div>
          </div>
          <div className="sidebar-contact"><p>Get in.touch</p><div><a className="button primary" href="mailto:rizkid39zyplack@gmail.com?subject=Let's%20work%20together">Start a conversation</a><CopyButton value="rizkid39zyplack@gmail.com" label="Copy email" onCopied={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600); }} /></div></div>
        </aside>

        <main className="main-panel" ref={mainRef}>
          <div className="gutter" aria-hidden="true">{Array.from({ length: 260 }, (_, index) => <span key={index}>{index + 1}</span>)}</div>

          <section className="hero section" id="work">
            <p className="code-comment">&lt;!-- Hero section --&gt;</p>
            <p className="eyebrow"><i /> Engineering × Intelligence × Design</p>
            <h2>Building as a<br /><span className="typed-role"><span>{typedRole}</span><i aria-hidden="true" /></span></h2>
            <p className="hero-intro">I connect field engineering, machine learning, software, and product thinking, turning inspection data and complex operations into safer, faster, easier-to-use systems.</p>
            <div className="metrics"><div><strong>03</strong><span>core disciplines</span></div><div><strong>09</strong><span>verified roles</span></div><div><strong>2017</strong><span>building since</span></div></div>

            <div className="section-label">Selected work</div>
            <div className="project-grid">
              {projects.map((project) => (
                <button type="button" className="project-card" key={project.id} onClick={() => setSelectedProject(project)} aria-label={`Open details for ${project.title}`}>
                  <div className="project-heading"><span>{project.domain}</span><h3>{project.title}</h3></div>
                  <div className="project-art"><ProjectArt type={project.art} /><span>{project.metric}</span></div>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="statement" aria-hidden="true"><div><span>FIELD TO MODEL</span><span>MODEL TO DECISION</span><span>FIELD TO MODEL</span></div></section>

          <section className="about section" id="about">
            <p className="code-comment">&lt;!-- About me --&gt;</p>
            <div className="section-heading"><h2>One career.<br /><span>Three lenses.</span></h2><small>ABOUT</small></div>
            <div className="about-grid"><p>I began with programming and product design, moved deeper into data science, and built a field foundation through NDT before specializing in pipeline integrity. The result is a practice that understands both the <mark>physical asset</mark> and the <mark>digital system</mark> around it.</p><p>I enjoy translating standards, inspection evidence, and operational constraints into tools people can trust, from ILI and FFS workflows to predictive models and clear interfaces.</p><div className="principle"><span>Operating principle</span><strong>Engineering rigor.<br />Machine intelligence.<br />Human clarity.</strong></div></div>
          </section>

          <section className="experience section" id="experience">
            <div className="section-label">Complete career timeline</div>
            <div className="section-heading"><h2>Work that shaped<br /><span>the whole system.</span></h2><small>{experiences.length} roles</small></div>
            <div className="timeline">
              {experiences.map((item) => (
                <article key={`${item.role}-${item.company}`}>
                  <div className="timeline-meta"><time>{item.period}</time><span>{item.domain}</span></div>
                  <div className="timeline-content"><h3>{item.role}</h3><h4>{item.company}</h4><p className="location">{item.location}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
                </article>
              ))}
            </div>
          </section>

          <section className="capabilities section" id="capabilities">
            <div className="section-label">What I do</div>
            <div className="capability-grid">{capabilities.map((capability) => <article key={capability.title}><h3>{capability.title}</h3><ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
          </section>

          <section className="stack section" id="stack">
            <div className="section-label">Tech stack</div>
            <div className="stack-grid">{stack.map(([icon, title, note]) => <div key={title}><span className="stack-icon"><Image src={`/assets/icons/${icon}.svg`} alt="" width={44} height={44} /></span><strong>{title}</strong><small>{note}</small></div>)}</div>
          </section>

          <section className="insights section" id="insights">
            <p className="code-comment">&lt;!-- Insights & ideas --&gt;</p>
            <div className="section-heading"><h2>Notes from<br /><span>the field.</span></h2><small>WRITING</small></div>
            <div className="article-grid">
              <a href="https://medium.com/@rizkid39zyplack/melampaui-api-580-dan-581-dari-standar-baku-ke-simulasi-prediktif-cara-baru-melihat-risiko-di-7c881c13aaa5" target="_blank" rel="noreferrer"><span>June 08, 2026 · 45 min</span><h3>Beyond API 580 & 581: From Standards to Predictive Risk Simulation</h3><b>Read the article</b></a>
              <a href="https://www.linkedin.com/in/fadillahrizkhi/recent-activity/all/" target="_blank" rel="noreferrer"><span>Field notes · Ongoing</span><h3>Asset integrity, corrosion, ILI data, and practical AI for oil & gas</h3><b>View LinkedIn posts</b></a>
            </div>
          </section>

          <section className="contact section" id="contact"><div><p className="code-comment">&lt;!-- Get in touch --&gt;</p><h2>Let&apos;s build<br /><span>something reliable.</span></h2></div><div className="contact-panel"><p>Have a pipeline-integrity challenge, an applied-AI idea, or a product that needs sharper systems thinking?</p><a href="mailto:rizkid39zyplack@gmail.com">rizkid39zyplack@gmail.com</a><div><span>Balikpapan, Indonesia</span><span>GMT+8</span></div></div></section>
          <footer><span>© 2026 M Nur Rizki Fadillah</span><span>Built with Next.js + React</span><a href="#work">Back to top</a></footer>
        </main>

        <aside className="section-nav"><p>Get to know</p><nav>{navItems.map(([id, label]) => <a className={activeSection === id ? "active" : ""} href={`#${id}`} key={id}>{label}</a>)}</nav><div className="rail-brand"><strong>RF</strong><span>ENGINEERING<br />WITH CLARITY</span></div></aside>
      </div>

      {selectedProject && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project"><X /></button><span>{selectedProject.domain}</span><h2 id="modal-title">{selectedProject.title}</h2><strong>{selectedProject.metric}</strong><p>{selectedProject.description}</p><div>{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" onClick={() => setSelectedProject(null)}>Discuss a similar project</a></div></div>}
      <div className={`toast ${copied ? "show" : ""}`}>Email copied</div>
    </>
  );
}
