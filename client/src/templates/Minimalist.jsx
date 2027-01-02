
import "./Minimalist.css";

function Minimalist({ user }) {
  if (!user) {
    return <p>Portfolio not found.</p>;
  }

  return (
    <div className="minimalist-page">
      <header className="minimalist-header">
        <h1>{user.name}</h1>
        {user.isPro && (
  <span className="pro-badge">PRO</span>
)}
        <p>{user.bio}</p>

        <div className="minimalist-links">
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

      <section className="minimalist-section">
        <h2>Skills</h2>

        {["frontend", "backend", "devops"].map((category) => (
          <div key={category} className="minimalist-skill-group">
            <h3>{category}</h3>

            <div className="minimalist-skills">
              {(user.skills?.[category] || []).map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="minimalist-section">
        <h2>Projects</h2>

        {(user.projects || []).map((project, index) => (
          <article className="minimalist-project" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="minimalist-skills">
              {(project.technologies || []).map((technology, i) => (
                <span key={i}>{technology}</span>
              ))}
            </div>

            <div className="minimalist-links">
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

<section className="minimalist-section">
  <h2>Contact Me</h2>

  <form
    onSubmit={async (event) => {
      event.preventDefault();

      const formData = new FormData(event.currentTarget);

      try {
        const response = await fetch(
          "https://codefolio-backend-28ey.onrender.com/api/contact/send",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: formData.get("name"),
              email: formData.get("email"),
              message: formData.get("message")
            })
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to send message.");
        }

        alert("Message sent successfully!");
        event.currentTarget.reset();

      } catch (error) {
        alert(error.message);
      }
    }}
  >
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
    />

    <textarea
      name="message"
      placeholder="Your Message"
      required
    />

    <button type="submit">Send Message</button>
  </form>
</section>



      <footer className="minimalist-footer">
        <p>Built with CodeFolio</p>
      </footer>
    </div>
  );
}

export default Minimalist;
