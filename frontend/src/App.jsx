import {
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  BriefcaseBusiness
} from "lucide-react";

import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "HTML", "CSS", "JavaScript", "React.js",
    "Node.js", "Express.js", "MongoDB", "Python",
    "C", "Git & GitHub"
  ];

  const projects = [
    {
      number: "01",
      title: "Prompt Shield AI",
      category: "AI / Full Stack Development",
      description:
        "An AI-powered platform designed to analyze prompts, identify security risks and optimize user prompts.",
      tech: ["React", "Python", "FastAPI", "PostgreSQL"],
      link: "https://github.com/Neerugattisreecharan/Prompt-shield-ai"
    },
    {
      number: "02",
      title: "AI Interview Assist",
      category: "Artificial Intelligence",
      description:
        "An AI-based interview preparation project designed to help candidates improve their interview readiness.",
      tech: ["Python", "AI", "Web Development"],
      link: "#"
    },
    {
      number: "03",
      title: "Personal Portfolio",
      category: "Full Stack Development",
      description:
        "A responsive personal portfolio showcasing my technical skills, projects and development journey.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#"
    }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Charan<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO */}
     
<section className="hero section" id="home">

  <div className="hero-content">

    <div className="availability">
      <span className="status-dot"></span>
      Available for opportunities
    </div>

    <p className="hero-intro">HELLO, I'M</p>

    <h1>
      N. Sree <span>Charan.</span>
    </h1>

    <h2>
      Aspiring Full Stack <br />
      <span>Developer</span>
    </h2>

    <p className="hero-description">
      I build modern web applications and explore
      AI-powered solutions. Passionate about turning
      ideas into meaningful digital experiences.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="primary-btn">
        Explore My Work <ArrowUpRight size={18} />
      </a>

      <a href="#contact" className="secondary-btn">
        Contact Me
      </a>
    </div>

    <div className="social-links">
      <a href="https://github.com/Neerugattisreecharan">
        <Code2 />
      </a>

      <a href="https://www.linkedin.com/">
        <BriefcaseBusiness />
      </a>

      <a href="mailto:your-email@gmail.com">
        <Mail />
      </a>
    </div>

  </div>

  <div className="hero-visual">

    <div className="visual-glow"></div>

    <div className="profile-card">

      <div className="card-top">
        <span></span>
        <span></span>
        <span></span>
        <p>developer.js</p>
      </div>

      <div className="code-content">
        <p><span className="purple">const</span> developer = {"{"}</p>
        <p className="indent">name: <span className="green">"Charan"</span>,</p>
        <p className="indent">role: <span className="green">"Full Stack Developer"</span>,</p>
        <p className="indent">education: <span className="green">"B.Tech CSE (AI)"</span>,</p>
        <p className="indent">passion: <span className="green">"Building Ideas"</span></p>
        <p>{"}"}</p>
      </div>

      <div className="code-footer">
        <Code2 size={15} />
        <span>Always learning. Always building.</span>
      </div>

    </div>

    <div className="floating-icon icon-one">
      <Code2 />
    </div>

    <div className="floating-icon icon-two">
      <Sparkles />
    </div>

  </div>

  <a href="#about" className="scroll-down">
    Scroll to explore <ChevronDown size={17} />
  </a>

</section>


      {/* ABOUT */}
      <section className="section about-section" id="about">
        <p className="section-label">01 / ABOUT ME</p>
        <h2 className="section-title">
          Turning ideas into <span>digital reality.</span>
        </h2>

        <div className="about-grid">
          <div>
            <p className="about-text">
              I'm N. Sree Charan, a B.Tech Computer Science
              and Engineering student specializing in Artificial
              Intelligence.
            </p>

            <p className="about-text">
              I enjoy developing web applications, exploring
              artificial intelligence and learning new technologies.
              My goal is to become a skilled full stack developer
              who builds impactful products.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span>Education</span>
              <h3>B.Tech CSE (AI)</h3>
              <p>Aditya College of Engineering</p>
            </div>

            <div className="detail-card">
              <span>Interests</span>
              <h3>Web Development & AI</h3>
              <p>Building practical applications</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <p className="section-label">02 / MY EXPERTISE</p>
        <h2 className="section-title">
          Technologies I <span>work with.</span>
        </h2>

        <p className="section-description">
          Technologies and tools I am learning and using
          to build my projects.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                0{index + 1}
              </span>
              <h3>{skill}</h3>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <p className="section-label">03 / SELECTED WORK</p>
        <h2 className="section-title">
          Projects I've <span>built.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <ExternalLink size={20} />
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.link}
                target={project.link === "#" ? undefined : "_blank"}
                rel="noreferrer"
                className="project-link"
              >
                View Project <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-label">04 / GET IN TOUCH</p>

        <h2 className="section-title">
          Have an idea? <span>Let's connect.</span>
        </h2>

        <p className="section-description">
          I'm always interested in discussing projects,
          collaboration and new opportunities.
        </p>

        <a href="mailto:charan@example.com" className="primary-btn">
          Send Me an Email <Mail size={18} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          Charan<span>.</span>
        </a>

        <p>Designed & Built by N. Sree Charan</p>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
