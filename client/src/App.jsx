
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import PublicPortfolio from './PublicPortfolio'
import Minimalist from './templates/Minimalist'
import Cyberpunk from './templates/Cyberpunk'
import './App.css'

function App() {
  const [message, setMessage] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");
const [loginMessage, setLoginMessage] = useState("");
const [isLoggedIn, setIsLoggedIn] = useState(
  Boolean(localStorage.getItem("token"))
);
  const [previewUser, setPreviewUser] = useState({
  name: "",
  bio: "",
  github: "",
  linkedin: "",
  resume: "",
  skills: {
    frontend: [],
    backend: [],
    devops: []
  },
  projects: [],
  templateId: "minimalist"
});
const handleLogin = async (event) => {
  event.preventDefault();

  try {
    const response = await fetch(
      "https://codefolio-backend-28ey.onrender.com/api/users/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Login failed");
    }

    localStorage.setItem("token", result.token);
    setIsLoggedIn(true);
    setLoginMessage("Login successful!");

  } catch (error) {
    setLoginMessage(error.message);
  }
};

const handleSave = async (event) => {
  event.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    setMessage("Please login first.");
    return;
  }

  const formData = new FormData(event.currentTarget);

  const portfolioData = {
    name: formData.get("name"),
    bio: formData.get("bio"),
    github: formData.get("github"),
    linkedin: formData.get("linkedin"),
    resume: formData.get("resume"),

    skills: {
      frontend: formData.get("frontend").split(",").map(s => s.trim()).filter(Boolean),
      backend: formData.get("backend").split(",").map(s => s.trim()).filter(Boolean),
      devops: formData.get("devops").split(",").map(s => s.trim()).filter(Boolean)
    },

    projects: [
      {
        title: formData.get("projectTitle"),
        description: formData.get("projectDescription"),
        technologies: formData.get("technologies").split(",").map(s => s.trim()).filter(Boolean),
        githubLink: formData.get("githubLink"),
        liveLink: formData.get("liveLink")
      }
    ],

    templateId: formData.get("templateId")
  };

  try {
    const response = await fetch("https://codefolio-backend-28ey.onrender.com/api/portfolio/save", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(portfolioData)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to save portfolio.");
    }

    setMessage("Portfolio saved successfully!");

  } catch (error) {
    setMessage(error.message);
  }
};
const handlePreviewChange = (event) => {
  const formData = new FormData(event.currentTarget);

  setPreviewUser({
    name: formData.get("name") || "",
    bio: formData.get("bio") || "",
    github: formData.get("github") || "",
    linkedin: formData.get("linkedin") || "",
    resume: formData.get("resume") || "",

    skills: {
      frontend: (formData.get("frontend") || "").split(",").map(s => s.trim()).filter(Boolean),
      backend: (formData.get("backend") || "").split(",").map(s => s.trim()).filter(Boolean),
      devops: (formData.get("devops") || "").split(",").map(s => s.trim()).filter(Boolean)
    },

    projects: [
      {
        title: formData.get("projectTitle") || "",
        description: formData.get("projectDescription") || "",
        technologies: (formData.get("technologies") || "").split(",").map(s => s.trim()).filter(Boolean),
        githubLink: formData.get("githubLink") || "",
        liveLink: formData.get("liveLink") || ""
      }
    ],

    templateId: formData.get("templateId") || "minimalist"
  });
};

  return (
  <Routes>
    <Route path="/" element={
      <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">C</span>
          CodeFolio
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#templates">Templates</a>
          <a href="#about">About</a>
        </div>

        <a href="#builder" className="nav-button">
          Get Started →
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="tag">✦ YOUR CAREER, YOUR PORTFOLIO</span>

          <h1>
            Build Your Developer
            <span> Portfolio in Minutes.</span>
          </h1>

          <p>
            Create a stunning professional portfolio without
            writing complicated code. Add your projects, skills
            and experience, choose a template, and share your work
            with the world.
          </p>

          <div className="hero-buttons">
            <a href="#builder" className="primary-button">
              Create Your Portfolio →
            </a>

            <a href="#templates" className="secondary-button">
              Explore Templates
            </a>
          </div>

          <div className="hero-info">
            <span>✓ Easy to use</span>
            <span>✓ No coding required</span>
            <span>✓ Professional designs</span>
          </div>
        </div>

        <div className="hero-card">
          <div className="preview-top">
            <span>● ● ●</span>
            <span>Portfolio Preview</span>
          </div>

          <div className="preview-content">
            <div className="avatar">JD</div>
            <h2>John Developer</h2>
            <p>Full Stack Developer</p>

            <div className="preview-line"></div>

            <h3>About Me</h3>
            <p className="preview-description">
              Passionate developer building creative digital
              experiences with modern technologies.
            </p>

            <h3>My Skills</h3>
            <div className="skill-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <h3>Featured Project</h3>
            <div className="project-box">
              <strong>My Web Application</strong>
              <p>A modern full-stack project.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features section" id="features">
        <div className="section-heading">
          <span className="tag">FEATURES</span>
          <h2>Everything You Need to Stand Out</h2>
          <p>
            All the tools you need to create and manage your
            developer portfolio in one place.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Profile Builder</h3>
            <p>
              Add your personal information, biography,
              social links and resume.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Project Showcase</h3>
            <p>
              Display your projects with descriptions,
              technologies and GitHub links.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Multiple Templates</h3>
            <p>
              Choose from professionally designed portfolio
              templates.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Live Preview</h3>
            <p>
              Preview how your portfolio looks before
              publishing it online.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Public Portfolio</h3>
            <p>
              Share your own portfolio link with recruiters
              and potential employers.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📩</div>
            <h3>Contact Integration</h3>
            <p>
              Allow visitors to contact you directly
              through your portfolio.
            </p>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="templates section" id="templates">
        <div className="section-heading">
          <span className="tag">DESIGN YOUR WAY</span>
          <h2>Choose Your Portfolio Style</h2>
          <p>
            Select a design that matches your personality
            and professional goals.
          </p>
        </div>

        <div className="template-grid">
          <div className="template-card">
            <div className="template-preview minimalist">
              <div className="mock-heading"></div>
              <div className="mock-line"></div>
              <div className="mock-line short"></div>
              <div className="mock-block"></div>
            </div>
            <h3>Minimalist</h3>
            <p>Clean, simple and elegant.</p>
          </div>

          <div className="template-card">
            <div className="template-preview cyberpunk">
              <div className="mock-heading"></div>
              <div className="mock-line"></div>
              <div className="mock-line short"></div>
              <div className="mock-block"></div>
            </div>
            <h3>Cyberpunk</h3>
            <p>Bold, creative and futuristic.</p>
          </div>

          <div className="template-card">
            <div className="template-preview corporate">
              <div className="mock-heading"></div>
              <div className="mock-line"></div>
              <div className="mock-line short"></div>
              <div className="mock-block"></div>
            </div>
            <h3>Corporate</h3>
            <p>Professional and business-ready.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section" id="builder">
        <span className="tag">START YOUR JOURNEY</span>
        <h2>Your Next Opportunity Starts Here.</h2>
        <p>
          Build your online presence and showcase your
          developer journey with CodeFolio.
        </p>
        <a href="#profile-form" className="primary-button" >
          Get Started →
        </a>
      </section>
{/* Builder Dashboard */}

{/* Builder Dashboard */}
<section id="profile-form" className="builder-section">
  <span className="tag">CREATE YOUR PORTFOLIO</span>
  <h2>Build Your Developer Profile</h2>
  <p>Enter your details to create your professional portfolio.</p>
{!isLoggedIn ? (
  <div className="login-section">
    <h3>Login to CodeFolio</h3>

    <form onSubmit={handleLogin}>
      <label>Email</label>
      <input
        type="email"
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        value={loginPassword}
        onChange={(e) => setLoginPassword(e.target.value)}
        placeholder="Enter your password"
        required
      />

      <button type="submit" className="primary-button">
        Login
      </button>

      <p>{loginMessage}</p>
    </form>
  </div>
) : (
  <p>You are logged in! You can now save your portfolio.</p>
)}
  <form
  className="builder-form"
  onSubmit={handleSave}
  onChange={handlePreviewChange}
>
    <h3>Personal Information</h3>

    <label>Full Name</label>
    <input type="text" name="name" placeholder="Enter your name" />

    <label>Username</label>
    <input type="text" name="username" placeholder="Choose a username" />

    <label>Professional Bio</label>
    <textarea name="bio" placeholder="Write a short introduction..." rows="4" />

    <h3>Social Links</h3>

    <label>GitHub URL</label>
    <input type="url" name="github" placeholder="https://github.com/username" />

    <label>LinkedIn URL</label>
    <input type="url" name="linkedin" placeholder="https://linkedin.com/in/username" />

    <label>Resume URL</label>
    <input type="url" name="resume" placeholder="Enter your resume link" />

    <h3>Skills</h3>

    <label>Frontend Skills</label>
    <input type="text" name="frontend" placeholder="HTML, CSS, React" />

    <label>Backend Skills</label>
    <input type="text" name="backend" placeholder="Node.js, Express, Python" />

    <label>DevOps Skills</label>
    <input type="text" name="devops" placeholder="Git, GitHub, Docker" />

    <h3>Project Details</h3>

    <label>Project Title</label>
    <input type="text" name="projectTitle" placeholder="Enter project name" />

    <label>Project Description</label>
    <textarea name="projectDescription" placeholder="Describe your project..." rows="3" />

    <label>Technologies Used</label>
    <input type="text" name="technologies" placeholder="React, Node.js, MongoDB" />

    <label>GitHub Repository Link</label>
    <input type="url" name="githubLink" placeholder="Enter repository URL" />

    <label>Live Project Link</label>
    <input type="url" name="liveLink" placeholder="Enter live project URL" />
    
    <h3>Choose Your Portfolio Template</h3>

<label>Select Template</label>
<select name="templateId" defaultValue="minimalist">
  <option value="minimalist">Minimalist - Clean & Professional</option>
  <option value="cyberpunk">Cyberpunk - Dark & Futuristic</option>
</select>

    <button type="submit" className="primary-button">
      Save Portfolio
    </button>

    <p>{message}</p>
 </form>

<div className="live-preview">
  <h3>Live Portfolio Preview</h3>

  {previewUser.templateId === "cyberpunk" ? (
    <Cyberpunk user={previewUser} />
  ) : (
    <Minimalist user={previewUser} />
  )}
</div>

</section>


      {/* Footer */}
      <footer className="footer" id="about">
        <a href="#" className="logo">
          <span className="logo-icon">C</span>
          CodeFolio
        </a>

        <p>Build. Showcase. Grow.</p>
        <p>© 2026 CodeFolio. All rights reserved.</p>
      </footer>

    </div>
    }/>
    <Route path="/:username" element={<PublicPortfolio/>}/>
    </Routes>
  )
}

export default App
