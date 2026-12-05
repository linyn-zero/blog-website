import { profile } from '../data/profile'

type SidebarProps = {
  mobileOpen: boolean
  onToggleMobile: () => void
}

export function Sidebar({ mobileOpen, onToggleMobile }: SidebarProps) {
  return (
    <>
      <header className="mobile-bar" aria-label="Mobile navigation">
        <img
          className="mobile-avatar"
          src={profile.avatarSrc}
          alt={profile.avatarAlt}
          width={48}
          height={48}
        />
        <div className="mobile-identity">
          <strong>{profile.name}</strong>
        </div>
        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={mobileOpen}
          aria-controls="site-sidebar"
          onClick={onToggleMobile}
        >
          Links
        </button>
      </header>

      <aside
        id="site-sidebar"
        className={`sidebar${mobileOpen ? ' is-open' : ''}`}
        aria-label="Profile and links"
      >
        <div className="identity">
          <img
            className="avatar"
            src={profile.avatarSrc}
            alt={profile.avatarAlt}
            width={250}
            height={250}
          />
          <h1>{profile.name}</h1>
          <p className="affiliation">
            {profile.affiliation.map((line, index) =>
              line.trim() === '' ? (
                <span
                  key={`gap-${index}`}
                  className="affiliation-gap"
                  aria-hidden="true"
                />
              ) : (
                <span key={line}>{line}</span>
              ),
            )}
          </p>
        </div>
        <ul className="nav-links">
          {profile.links.map((link) => (
            <li key={link.label}>
              <span className="label">{link.label}</span>
              <a
                href={link.href}
                {...(link.href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  )
}
