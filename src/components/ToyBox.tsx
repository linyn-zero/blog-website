import { toys, type Toy } from '../data/toys'

function ToyCard({ toy }: { toy: Toy }) {
  const body = (
    <>
      <span className={`swatch ${toy.swatch}`} aria-hidden="true" />
      <h3>{toy.title}</h3>
      <span className="slug">{toy.slug}</span>
      <p>{toy.description}</p>
      {toy.badge ? <span className="badge">{toy.badge}</span> : null}
      {toy.soon ? <span className="cta-muted">即将上线</span> : null}
    </>
  )

  if (toy.soon || !toy.href) {
    return (
      <article className="toy-card is-soon" aria-label={`${toy.title}（即将上线）`}>
        {body}
      </article>
    )
  }

  return (
    <a
      className="toy-card"
      href={toy.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {body}
    </a>
  )
}

export function ToyBox() {
  return (
    <section className="hero-toybox" aria-labelledby="toybox-title">
      <header className="section-head">
        <h2 id="toybox-title">玩具宝箱</h2>
        <p>
          亲手做的小玩意儿：尽量留在本机、少打扰工作流。点卡片可前往项目或演示（若有）。
        </p>
      </header>
      <div className="toy-grid">
        {toys.map((toy) => (
          <ToyCard key={toy.id} toy={toy} />
        ))}
      </div>
    </section>
  )
}
