import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const skillGroups = [
    {
      number: "01",
      title: "Backend Development",
      description:
        "Developing server-side applications, business logic and backend services.",
      skills: ["Java", "Spring Boot", "Node.js", "Express.js", ".NET"],
    },
    {
      number: "02",
      title: "Frontend Development",
      description:
        "Creating responsive interfaces and interactive web experiences.",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
      number: "03",
      title: "Database Technologies",
      description:
        "Working with relational and NoSQL databases to manage application data.",
      skills: ["MySQL", "MongoDB"],
    },
    {
      number: "04",
      title: "Java Technologies & Tools",
      description:
        "Working with Java persistence technologies and development tools.",
      skills: ["Advanced JDBC", "Hibernate", "Git", "GitHub"],
    },
  ];

  const projects = [
    {
      number: "01",
      name: "Radhe-Krishna Nursery",
      category: "FULL STACK E-COMMERCE",
      description:
        "Designed and developed a full-stack e-commerce platform for a nursery business. The application enables customers to browse plants, manage shopping activities, place orders and complete online payments through an integrated checkout experience.",
      features: [
        "Product Catalog & Inventory Management",
        "Customer Registration & Authentication",
        "Shopping Cart & Wishlist",
        "Razorpay Payment Integration",
        "Admin Dashboard & Order Management",
        "Order Tracking & Shipment Updates",
        "Order Cancellation & Refund Handling",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Razorpay",
      ],
      link: "https://github.com/sachintambre",
      linkText: "Visit GitHub Profile",
    },
    {
      number: "02",
      name: "TextUtil-React",
      category: "REACT WEB APPLICATION",
      description:
        "Developed a responsive text utility application using React. It provides convenient text transformation and analysis tools through an interactive interface, helping users process and understand text efficiently.",
      features: [
        "Uppercase & Lowercase Conversion",
        "Text Transformation Utilities",
        "Word & Character Counting",
        "Reading Time Estimation",
        "Text Preview & Analysis",
        "Responsive User Interface",
      ],
      technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],
      link: "https://github.com/sachintambre/TextUtil-React",
      linkText: "View GitHub Repository",
    },
  ];

  const socialProfiles = [
    {
      icon: "in",
      label: "LINKEDIN",
      title: "Professional Network",
      description: "Connect with me and explore my professional experience.",
      link: "https://www.linkedin.com/in/sachin-tambre-309732217/",
      linkText: "Visit LinkedIn",
    },
    {
      icon: "H",
      label: "HACKERRANK",
      title: "Coding Practice",
      description: "Explore my coding practice and technical skill profiles.",
      link: "https://www.hackerrank.com/profile/Sachinvtambre",
      linkText: "Visit HackerRank",
    },
    {
      icon: "LC",
      label: "LEETCODE",
      title: "Problem Solving",
      description: "Explore my problem-solving practice and coding journey.",
      link: "https://leetcode.com/u/Sachin_Tambre/",
      linkText: "Visit LeetCode",
    },
    {
      icon: "CC",
      label: "CODECHEF",
      title: "Competitive Programming",
      description: "Check out my competitive programming profile.",
      link: "https://www.codechef.com/users/sachintambre",
      linkText: "Visit CodeChef",
    },
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          ST<span>.</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>

        <div className="nav-actions">
          <a
            href={`${process.env.PUBLIC_URL}/SACHINTAMBRE.pdf`}
            download="SACHINTAMBRE.pdf"
            className="nav-resume-button"
          >
            Download CV ↓
          </a>

          <a
            href="https://github.com/sachintambre"
            target="_blank"
            rel="noreferrer"
            className="nav-button"
          >
            GitHub ↗
          </a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span></span>
              BACKEND DEVELOPER | FULL STACK DEVELOPER
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Sachin <span>Tambre.</span>
            </h1>

            <h2>
              Building reliable backend systems and practical full-stack
              applications.
            </h2>

            <p className="hero-description">
              I develop backend services and full-stack web applications using
              Java, Spring Boot, Node.js and React. I enjoy building APIs,
              integrating databases and creating practical solutions with clean,
              maintainable code.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/sachintambre"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <span></span>
              <a
                href="https://www.linkedin.com/in/sachin-tambre-309732217/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="profile-card">
              <div className="profile-card-top">
                <span>DEVELOPER PROFILE</span>
                <span className="profile-dot"></span>
              </div>

              <div className="profile-image-wrapper">
                <img
                  src={`${process.env.PUBLIC_URL}/profile.png`}
                  alt="Sachin Tambre developer avatar"
                  className="profile-image"
                />
              </div>

              <h3>Sachin Tambre</h3>
              <p>Full Stack Developer</p>

              <div className="profile-divider"></div>

              <div className="profile-tech">
                <span>React.js</span>
                <span>Node.js</span>
                <span>Java</span>
                <span>MongoDB</span>
              </div>

              <div className="profile-card-bottom">
                <span>CREATING WITH PURPOSE</span>
                <span>2026</span>
              </div>
            </div>

            <div className="floating-tag tag-one">{"< React />"}</div>
            <div className="floating-tag tag-two">{"{ Java }"}</div>
          </div>
        </section>

        <section className="intro-strip">
          <p>
            <span>01</span> FULL STACK DEVELOPMENT
          </p>
          <p>
            <span>02</span> BACKEND DEVELOPMENT
          </p>
          <p>
            <span>03</span> DATABASE TECHNOLOGIES
          </p>
        </section>

        <section className="about-section" id="about">
          <div className="about-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>
              Turning ideas into <span>digital solutions.</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-description">
              <p>
                Hello! I'm Sachin Tambre, a Backend Developer at Wiley (MThree),
                based in Bengaluru. I have been working in this role since March
                2024, building my professional experience in software
                development.
              </p>

              <p>
                My technical focus is backend development, with an interest in
                building application logic, working with APIs, handling data and
                developing reliable server-side solutions.
              </p>

              <p>
                My technology background includes Java, Spring Boot, Advanced
                JDBC, Hibernate, MySQL, Node.js, Express.js, MongoDB and .NET. I
                also work with React.js and JavaScript to develop full-stack
                applications.
              </p>

              <p>
                Alongside my professional experience, I enjoy developing
                practical projects that strengthen my understanding of
                application architecture, database integration and end-to-end
                development. I'm always looking to learn, improve and take on
                meaningful engineering challenges.
              </p>
            </div>

            <div className="about-highlights">
              <div className="about-highlight">
                <span>01</span>
                <div>
                  <h3>Professional Experience</h3>
                  <p>
                    Backend Developer at Wiley (MThree), working since March
                    2024.
                  </p>
                </div>
              </div>

              <div className="about-highlight">
                <span>02</span>
                <div>
                  <h3>Backend Engineering</h3>
                  <p>
                    Building application logic and working with APIs, databases
                    and server-side technologies.
                  </p>
                </div>
              </div>

              <div className="about-highlight">
                <span>03</span>
                <div>
                  <h3>Full Stack Projects</h3>
                  <p>
                    Applying frontend and backend technologies to build
                    practical web applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="skills-heading">
            <span className="section-label">02 / MY SKILLS</span>
            <h2>
              Technologies behind <span>my work.</span>
            </h2>
            <p>
              A growing toolkit of technologies and tools I use to build,
              develop and understand modern applications.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.number}>
                <div className="skill-card-top">
                  <span className="skill-number">{group.number}</span>
                  <span className="skill-card-icon">✳</span>
                </div>

                <h3>{group.title}</h3>
                <p className="skill-description">{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="skills-bottom">
            <span></span>
            <p>Always learning. Always building. Always improving.</p>
            <span></span>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="projects-heading">
            <span className="section-label">03 / SELECTED PROJECTS</span>
            <h2>
              Things I've <span>built.</span>
            </h2>
            <p>
              Practical applications that bring together technology,
              functionality and thoughtful user experiences.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-visual">
                  <div className="project-visual-glow"></div>
                  <span className="project-visual-symbol">
                    {project.number === "01" ? "✿" : "Aa"}
                  </span>
                  <span className="project-visual-label">
                    {project.number === "01"
                      ? "E-COMMERCE PLATFORM"
                      : "TEXT UTILITY APPLICATION"}
                  </span>
                </div>

                <h3>{project.name}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>KEY FEATURES</h4>
                  <div className="project-feature-list">
                    {project.features.map((feature) => (
                      <span key={feature}>
                        <span className="feature-check">✓</span>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  {project.linkText} <span>↗</span>
                </a>
              </article>
            ))}
          </div>

          <div className="projects-footer">
            <p>Interested in more of my work?</p>
            <a
              href="https://github.com/sachintambre"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              Explore All GitHub Repositories ↗
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-heading">
            <span className="section-label">04 / GET IN TOUCH</span>
            <h2>
              Let's build something <span>meaningful.</span>
            </h2>
            <p>
              I'm always open to discussing new opportunities, interesting
              projects and ideas. If you'd like to connect, feel free to reach
              out through email or any of my professional profiles.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-card-icon">✉</div>
              <div>
                <span className="contact-card-label">EMAIL ME</span>
                <h3>sachinvtambre@gmail.com</h3>
                <p>For opportunities, collaborations and enquiries.</p>
                <a
                  href="mailto:sachinvtambre@gmail.com?subject=Portfolio%20Enquiry"
                  className="contact-card-link"
                >
                  Send an Email <span>↗</span>
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">⌘</div>
              <div>
                <span className="contact-card-label">GITHUB</span>
                <h3>Explore My Code</h3>
                <p>Discover my repositories, projects and development work.</p>
                <a
                  href="https://github.com/sachintambre"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card-link"
                >
                  Visit GitHub <span>↗</span>
                </a>
              </div>
            </div>

            {socialProfiles.map((profile) => (
              <div className="contact-card" key={profile.label}>
                <div className="contact-card-icon">{profile.icon}</div>
                <div>
                  <span className="contact-card-label">{profile.label}</span>
                  <h3>{profile.title}</h3>
                  <p>{profile.description}</p>
                  <a
                    href={profile.link}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card-link"
                  >
                    {profile.linkText} <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-bottom">
            <span></span>
            <p>Have an idea? I'd love to hear from you.</p>
            <span></span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <h3>Sachin Tambre</h3>
          <p>Backend Developer | Full Stack Developer</p>
        </div>
        <p>Designed & built by author.</p>
        <span>© 2026</span>
      </footer>
    </div>
  );
}

export default App;
