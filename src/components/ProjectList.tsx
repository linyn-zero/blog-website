import { projects } from '../data/projects'

export function ProjectList() {
  return (
    <section aria-labelledby="projects-title">
      <header className="section-head">
        <h2 id="projects-title">Projects</h2>
      </header>
      {projects.map((project) => (
        <article key={project.id} className="case-card">
          <h3>{project.title}</h3>
          <div className="case-block">
            <h4>Background</h4>
            <p>{project.background}</p>
          </div>
          <div className="case-block">
            <h4>Overview</h4>
            <p>{project.intro}</p>
          </div>
          <div className="case-block">
            <h4>My contributions</h4>
            <ul>
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  )
}
