import { projects } from '../data/projects'

export function ProjectList() {
  return (
    <section aria-labelledby="projects-title">
      <header className="section-head">
        <h2 id="projects-title">项目经历</h2>
        <p>正式课题与协作项目（示例占位，可复制结构扩充）。</p>
      </header>
      {projects.map((project) => (
        <article key={project.id} className="case-card">
          <h3>{project.title}</h3>
          <div className="case-block">
            <h4>背景</h4>
            <p>{project.background}</p>
          </div>
          <div className="case-block">
            <h4>介绍</h4>
            <p>{project.intro}</p>
          </div>
          <div className="case-block">
            <h4>我的贡献</h4>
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
