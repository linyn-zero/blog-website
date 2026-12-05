import { toys, type Toy } from '../data/toys'
import { track } from '../lib/analytics'

function ToyCard({ toy }: { toy: Toy }) {
  const body = (
    <>
      <span className={`swatch ${toy.swatch}`} aria-hidden="true" />
      <h3>{toy.title}</h3>
      <span className="slug">{toy.slug}</span>
      <p>{toy.description}</p>
      {toy.badges?.length ? (
        <div className="badge-row">
          {toy.badges.map((label) => (
            <span key={label} className="badge">
              {label}
            </span>
          ))}
        </div>
      ) : null}
      {toy.soon ? <span className="cta-muted">Coming soon</span> : null}
    </>
  )

  if (toy.soon || !toy.href) {
    return (
      <article className="toy-card is-soon" aria-label={`${toy.title} (coming soon)`}>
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
      onClick={() => track('toy_click', { id: toy.id, title: toy.title })}
    >
      {body}
    </a>
  )
}

export function ToyBox() {
  return (
    <section className="hero-toybox" aria-labelledby="toybox-title">
      <header className="section-head">
        <h2 id="toybox-title">Toy Box</h2>
      </header>
      <div className="toy-grid">
        {toys.map((toy) => (
          <ToyCard key={toy.id} toy={toy} />
        ))}
      </div>
    </section>
  )
}
