
import { useState, useEffect } from "react";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  BriefcaseBusiness,
} from "lucide-react";

import "./App.css";
import profilePhoto from "./assets/images/charan-photo.PNG";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Projects state
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [contactStatus, setContactStatus] = useState("");
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Fetch projects from backend
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          "https://YOUR-RENDER-URL.onrender.com/api/projects"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();
        setProjects(data.projects || []);
      } catch (error) {
        console.error("Projects API Error:", error);
        setProjectsError(
          "Unable to load projects. Please try again later."
        );
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Skills
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "C",
    "Git & GitHub",
  ];

  // Close mobile menu
  const closeMenu = () => setMenuOpen(false);

  // Handle contact form inputs
  const handleContactChange = (e) => {
    const { name, value } = e.target;

    setContactForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Submit contact form to backend
  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setContactLoading(true);
    setContactStatus("");
    setContactSuccess(false);

    try {
      const response = await fetch(
        "https://YOUR-RENDER-URL.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactForm),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to send message"
        );
      }

      setContactSuccess(true);
      setContactStatus(
        data.message || "Message sent successfully!"
      );

      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact API Error:", error);

      setContactSuccess(false);
      setContactStatus(
        error.message || "Unable to send message. Please try again."
      );
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-bracket">{"<"}</span>
          Charan
          <span className="logo-bracket">{"/>"}</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <Sparkles size={16} />
              Welcome to my portfolio
            </p>

            <h1>
              Hi, I'm <span className="gradient-text">Sree Charan</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p className="hero-description">
              I build modern, responsive, and user-friendly web applications.
              I enjoy turning creative ideas into practical digital
              experiences using modern technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                View My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me <Mail size={18} />
              </a>
            </div>

            <a href="#about" className="scroll-link">
              Scroll to explore <ChevronDown size={18} />
            </a>
          </div>

          <div className="hero-visual">
            <div className="profile-photo">
              <img src={profilePhoto} alt="Sree Charan" />
            </div>

            <div className="profile-card">
              <div className="profile-card-header">
                <span className="window-dot red"></span>
                <span className="window-dot yellow"></span>
                <span className="window-dot green"></span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> developer = {"{"}
                </p>

                <p className="code-indent">
                  name: <span className="code-green">"Sree Charan"</span>,
                </p>

                <p className="code-indent">
                  role: <span className="code-green">"Full Stack Developer"</span>,
                </p>

                <p className="code-indent">
                  passion: <span className="code-green">"Building for the web"</span>,
                </p>

                <p className="code-indent">
                  learning: <span className="code-green">true</span>
                </p>

                <p>{"}"}</p>
              </div>

              <div className="code-card-footer">
                <Code2 size={16} />
                <span>Always learning. Always building.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">Get to know me</p>
            <h2>
              About <span className="gradient-text">Me</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-icon">
              <BriefcaseBusiness size={36} />
            </div>

            <div>
              <h3>A developer who loves building things</h3>

              <p>
                I'm Sree Charan, a passionate developer interested in creating
                modern web applications and solving real-world problems
                through technology. I enjoy learning new tools, exploring
                creative ideas, and continuously improving my development
                skills.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">What I work with</p>
            <h2>
              My <span className="gradient-text">Skills</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <Code2 size={20} />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Some things I've created</p>
            <h2>
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>

          <div className="projects-grid">
            {projectsLoading ? (
              <p>Loading projects...</p>
            ) : projectsError ? (
              <p>{projectsError}</p>
            ) : projects.length === 0 ? (
              <p>No projects available yet.</p>
            ) : (
              projects.map((project) => {
                const projectLink =
                  project.githubLink || project.liveLink;

                return (
                  <article className="project-card" key={project._id}>
                    <div className="project-card-top">
                      <div className="project-icon">
                        <Code2 size={24} />
                      </div>

                      {projectLink && (
                        <a
                          href={projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="project-tech">
                      {(project.techStack || []).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {projectLink && (
                      <a
                        href={projectLink}
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project <ArrowUpRight size={16} />
                      </a>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Let's connect</p>

            <h2>
              Get In <span className="gradient-text">Touch</span>
            </h2>
          </div>

          <div className="contact-content">
            <p>
              Have a project idea, an opportunity, or just want to say hello?
              I'd love to hear from you.
            </p>

            <form
              className="contact-form"
              onSubmit={handleContactSubmit}
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={handleContactChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={handleContactChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={contactForm.subject}
                onChange={handleContactChange}
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={contactForm.message}
                onChange={handleContactChange}
                required
                rows={5}
              />

              <button
                type="submit"
                className="primary-button"
                disabled={contactLoading}
              >
                {contactLoading ? "Sending..." : "Send Message"}
                <Mail size={18} />
              </button>

              {contactStatus && (
                <p
                  className={
                    contactSuccess
                      ? "contact-success"
                      : "contact-error"
                  }
                  role="status"
                >
                  {contactStatus}
                </p>
              )}
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Sree Charan. Built with React.
        </p>
      </footer>

    </div>
  );
}

export default App;
