import { useEffect, useState } from "react";
import "./App.css";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [formNote, setFormNote] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.22 }
    );

    const revealNodes = document.querySelectorAll(".reveal");
    revealNodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const top = section.offsetTop - 140;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    setFormNote("Thanks for reaching out. This is a UI-only contact form.");
    event.currentTarget.reset();
  };

  return (
    <div className="portfolio-root">
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo">
            Apoorva<span>.</span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            Menu
          </button>
          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="container hero-shell reveal visible">
            <span className="ambient ambient-left" aria-hidden="true"></span>
            <span className="ambient ambient-right" aria-hidden="true"></span>

            <div className="hero-grid">
              <div className="hero-content reveal">
                <p className="eyebrow">Java and Spring Boot Specialist</p>
                <h1>Apoorva A Chougale</h1>
                <h2>Software Development Portfolio</h2>
                <p>
                  Java Backend Developer with 1+ year of experience designing scalable
                  services using Java, Spring Boot, REST APIs, Hibernate, and SQL.
                  I build clean backend architecture, optimize performance, and deliver
                  reliable API-driven systems.
                </p>
                <div className="hero-cta">
                  <a className="btn primary" href="#projects">
                    View Projects
                  </a>
                  <a className="btn secondary" href="/Apoorva_Resume.pdf" download>
                    Download Resume
                  </a>
                </div>

                <div className="hero-meta">
                  <div>
                    <p className="meta-label">Focus</p>
                    <p className="meta-value">Backend APIs and System Design</p>
                  </div>
                  <div>
                    <p className="meta-label">Experience</p>
                    <p className="meta-value">1+ Years</p>
                  </div>
                  <div>
                    <p className="meta-label">Core Stack</p>
                    <p className="meta-value">Java | Spring Boot | SQL</p>
                  </div>
                </div>
              </div>

              <div className="hero-image-wrap reveal delay-1">
                <div className="hero-image-backdrop"></div>
                <img
                  src="/apoorva-hero.jpg"
                  alt="Apoorva A Chougale portrait"
                  className="hero-image"
                />

                <div className="hex-frame">
                  <img
                    src="/apoorva-hex.jpg"
                    alt="Apoorva A Chougale profile detail"
                    className="hex-image"
                  />
                </div>

                <span className="dot-grid" aria-hidden="true"></span>
                <span className="hero-tag">01</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section reveal" id="about">
          <div className="container">
            <h3 className="section-title">About Me</h3>
            <p className="section-text">
              I am a backend-focused developer with hands-on experience in Java,
              Spring Boot, JPA, Hibernate, and secure REST API development.
              I have supported production systems, built new features,
              improved query performance, and worked closely with cross-functional teams
              to deliver stable and scalable applications.
            </p>
          </div>
        </section>

        <section className="section alt reveal" id="skills">
          <div className="container">
            <h3 className="section-title">Skills</h3>
            <div className="skills-grid">
              <article className="card">
                <h4>Programming</h4>
                <p>Core Java, Python, JavaScript, SQL</p>
              </article>
              <article className="card">
                <h4>Backend</h4>
                <p>Spring Boot, Hibernate, JPA, REST API Design, MVC, JWT, OAuth</p>
              </article>
              <article className="card">
                <h4>Tools</h4>
                <p>Git, Postman, Eclipse, STS, JIRA, VS Code, Codex, Cursor</p>
              </article>
              <article className="card">
                <h4>Databases</h4>
                <p>MySQL, Oracle</p>
              </article>
              <article className="card">
                <h4>Cloud</h4>
                <p>AWS (Basics)</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section reveal" id="projects">
          <div className="container">
            <h3 className="section-title">Projects</h3>
            <div className="projects-grid">
              <article className="project-card">
                <h4>IoT-Based Smart Racks</h4>
                <p className="stack">Java, Spring Boot, IoT Integration, SQL</p>
                <p>Real-time inventory tracking platform using sensor-driven backend workflows.</p>
                <ul>
                  <li>Processed and managed live sensor data with backend logic.</li>
                  <li>Reduced manual stock checks through real-time updates.</li>
                  <li>Improved inventory visibility and monitoring efficiency.</li>
                </ul>
              </article>
              <article className="project-card">
                <h4>E-Commerce Application</h4>
                <p className="stack">Java, Spring Boot, REST APIs, MySQL</p>
                <p>Backend-first e-commerce platform supporting product and order lifecycles.</p>
                <ul>
                  <li>Developed product, cart, and order APIs.</li>
                  <li>Integrated relational database models for smooth operations.</li>
                  <li>Designed scalable transaction handling.</li>
                </ul>
              </article>
              <article className="project-card">
                <h4>Full-Stack Application Modules</h4>
                <p className="stack">Java, Python, JavaScript, SQL</p>
                <p>Built dynamic modules during internship and professional training.</p>
                <ul>
                  <li>Implemented backend logic and API integration.</li>
                  <li>Worked across multiple frameworks with strong adaptability.</li>
                  <li>Improved end-to-end debugging and delivery speed.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt reveal" id="experience">
          <div className="container">
            <h3 className="section-title">Experience</h3>
            <div className="timeline">
              <article className="timeline-item">
                <h4>Java Full Stack Intern | Kodnest Technologies</h4>
                <p className="muted">Jun 2025 - Feb 2026</p>
                <p>
                  Built full-stack applications using Java, Python, JavaScript, and SQL.
                  Developed backend logic and integrated APIs for dynamic applications.
                </p>
              </article>
              <article className="timeline-item">
                <h4>Systems Associate | Infosys Limited</h4>
                <p className="muted">Dec 2021 - Feb 2023</p>
                <p>
                  Built and supported backend services with Java and Spring Boot,
                  enhanced database query performance, and resolved production issues.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section reveal" id="education">
          <div className="container">
            <h3 className="section-title">Education</h3>
            <div className="education-grid">
              <article className="card">
                <h4>Master of Computer Applications (MCA)</h4>
                <p>Advanced training in software development and computer applications.</p>
              </article>
              <article className="card">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <p>Rani Channamma University, Belgaum | CGPA: 8.7 | 2018 - 2021</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section alt reveal" id="achievements">
          <div className="container">
            <h3 className="section-title">Achievements</h3>
            <div className="achievements">
              <article className="achievement-card">
                <h4>Most Magnetic Personality Award (2021)</h4>
                <p>Recognized for communication, leadership, and team engagement.</p>
              </article>
              <article className="achievement-card">
                <h4>LeetCode Progress</h4>
                <p>
                  Solved 50+ DSA problems. <a href="https://leetcode.com/u/ApoorvaAChougale/" target="_blank" rel="noreferrer">View profile</a>
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section contact reveal" id="contact">
          <div className="container">
            <h3 className="section-title">Contact</h3>
            <div className="contact-grid">
              <div className="contact-info">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:apoorvac2026@gmail.com">apoorvac2026@gmail.com</a>
                </p>
                <p>
                  <strong>LinkedIn:</strong>{" "}
                  <a href="http://www.linkedin.com/in/apoorva-chougale" target="_blank" rel="noreferrer">
                    linkedin.com/in/apoorva-chougale
                  </a>
                </p>
                <p>
                  <strong>GitHub:</strong>{" "}
                  <a href="https://github.com/apoorvachougale" target="_blank" rel="noreferrer">
                    github.com/apoorvachougale
                  </a>
                </p>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your name" required />

                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your email" required />

                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your message" required />

                <button type="submit" className="btn primary">
                  Send Message
                </button>
                <p className="form-note">{formNote}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Copyright 2026 Apoorva A Chougale | Java Backend Developer</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
