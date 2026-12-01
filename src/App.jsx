
import { useState } from "react";
import "./App.css";

const skills = [
  "Java Programming",
  "MySQL Database",
  "Basic Web Design",
  "Problem Solving"
];

const projects = [
  {
    number: "01",
    title: "Library Management System",
    description:
      "A system for organizing library records and managing books.",
    tech: ["Java", "MySQL"],
    github: ""
  },
  {
    number: "02",
    title: "Calculator Application",
    description:
      "A calculator application for performing basic calculations.",
    tech: ["Java"],
    github: "https://drive.google.com/file/d/1edS1ufzDLcK8GcG5KKPvOQ7woaTl8t_s/view"
  },
  {
    number: "03",
    title: "Android Registration App",
    description:
      "An Android app for registering students and managing their information.",
    tech: ["Android"],
    github: ""
  },
  {
    number: "04",
    title: "Bairr Save",
    description: "Project details coming soon.",
    tech: [],
    github: ""
  },
  {
    number: "05",
    title: "Sentiment Analysis",
    description:
      "An application that analyzes text and identifies its sentiment.",
    tech: [],
    github: ""
  },
  {
    number: "06",
    title: "Student Result System App",
    description:
      "An app for managing student records and academic results.",
    tech: [],
    github: ""
  }
];

function LoginPage() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const endpoint = import.meta.env.VITE_AUTH_API_URL;
    if (!endpoint) {
      setMessage("Login service is not configured. Set VITE_AUTH_API_URL in .env.local.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password")
        })
      });

      let result;
      try {
        result = await response.json();
      } catch {
        setMessage("The login service returned an invalid response.");
        return;
      }

      if (!response.ok) {
        setMessage(result.message || "Unable to log in. Check your email and password.");
        return;
      }

      if (result.authenticated !== true) {
        setMessage("The login service did not confirm authentication.");
        return;
      }

      window.location.assign("/portfolio");
    } catch {
      setMessage("Could not reach the login service. Check the API URL and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <a href="/" className="login-brand">arsema</a>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in</h1>
        <p className="login-intro">Enter your email and password to continue.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="primary-btn" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
          {message && <p className="login-message" role="alert">{message}</p>}
        </form>

        <a className="back-to-portfolio" href="/portfolio">
          Continue to portfolio
        </a>
      </section>
    </main>
  );
}

function App() {
  if (window.location.pathname.replace(/\/+$/, "") !== "/portfolio") {
    return <LoginPage />;
  }

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">arsema</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#skills">Skill</a>
          <a href="#about">About</a>
          <a href="#projects">Project</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/login" className="nav-button">
          Login
        </a>
      </header>

      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">HELLO</p>

          <h1>
            <span>Arsema Amare</span>
          </h1>

          <h2>I am a student at Mekedela Amba University</h2>

          <p className="description">
            I am studying software engineering and improving my
            programming, database and web design skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="/Arsema_Amare_CV.pdf"
               download
               className="outline-btn">
              Download CV
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/arsemaamar21-commits"
               target="_blank"
               rel="noreferrer">
              GitHub ↗
            </a>

            <a href="mailto:arsemaamar21@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-border"></div>
          <img
            src="/20260419_103233.jpg"
            alt="Arsema Amare"
          />
          <div className="image-label">
            <strong>Creative Developer</strong>
            <small>Learning • Building • Growing</small>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-card">
          <p>
            My name is Arsema Amare. I am from the Amhara region of Ethiopia,
            specifically from Gojjam, Weteabaye (Bikolo).
          </p>

          <p>
            My native language is Amharic, and I am Ethiopian Orthodox Christian.
            I celebrate Timket, Meskel and Genna. I am currently studying software
            engineering, especially Java and database systems such as MySQL.
            I am motivated to become a professional software developer.
          </p>

          <div className="about-details">
            <div>
              <strong>Education</strong>
              <span>Software Engineering Student</span>
            </div>
            <div>
              <strong>University</strong>
              <span>Mekedela Amba University</span>
            </div>
            <div>
              <strong>Location</strong>
              <span>Gojjam, Ethiopia</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills" id="skills">
        <div className="section-heading">
          <p className="eyebrow">MY TECHNICAL ABILITIES</p>
          <h2>My <span>Skills</span></h2>
          <p>Technologies and tools I work with.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span className="skill-dot"></span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {
        
      }
      <section className="section projects" id="projects">
        <div className="section-heading">
          <p className="eyebrow">MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p>Some applications I have worked on.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">
                {project.number}
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.github && (
                <a href={project.github}
                   target="_blank"
                   rel="noreferrer"
                   className="project-link">
                  View Project ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="contact-card">
          <p className="eyebrow">CONTACT US</p>

          <h2>Get in Touch</h2>

          <p>
            Email: arsemaamar21@gmail.com
            <br />
            Phone: +251 973608736
            <br />
            Telegram: @arsi0321
          </p>

          <a href="mailto:arsemaamar21@gmail.com"
             className="primary-btn">
            Send Me an Email
          </a>

          <a href="https://t.me/arsi0321"
             target="_blank"
             rel="noreferrer"
             className="github-link">
            Visit My Telegram ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Arsema Amare.
          All rights reserved.
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;
