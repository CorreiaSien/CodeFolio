
import "./Cyberpunk.css";

function Cyberpunk({ user }) {
  if (!user) {
    return <p>Portfolio not found.</p>;
  }

  return (
    <div className="cyber-page">
      <header className="cyber-header">
        <span className="cyber-tag">CODEFOLIO / DEVELOPER</span>

        <h1>{user.name}</h1>
        {user.isPro && (
  <span className="pro-badge">✦ PRO MEMBER</span>
)}

        <p>{user.bio}</p>

        <div className="cyber-links">
          {user.github && (
            <a href={user.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}

          {user.linkedin && (
            <a href={user.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}

          {user.resume && (
            <a href={user.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          )}
        </div>
      </header>

      <section className="cyber-section">
        <h2>01 / SKILLS</h2>

        {["frontend", "backend", "devops"].map((category) => (
          <div className="cyber-skill-group" key={category}>
            <h3>{category}</h3>

            <div className="cyber-skills">
              {(user.skills?.[category] || []).map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="cyber-section">
        <h2>02 / PROJECTS</h2>

        {(user.projects || []).map((project, index) => (
          <article className="cyber-project" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="cyber-skills">
              {(project.technologies || []).map((technology, i) => (
                <span key={i}>{technology}</span>
              ))}
            </div>

            <div className="cyber-links">
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  GitHub Repository
                </a>
              )}

              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  Live Project
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <footer className="cyber-footer">
        <p>POWERED BY CODEFOLIO_</p>
      </footer>
    </div>
  );
}

export default Cyberpunk;
