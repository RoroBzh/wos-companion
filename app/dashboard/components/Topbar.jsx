'use client'

export default function Topbar({ pseudo = 'Aria' }) {
  const initial = (pseudo || 'A').charAt(0).toUpperCase()

  return (
    <header className="topbar">
      <div className="title">
        Dashboard
        <small>Salut {pseudo}, voici ton compte WOS ❄️</small>
      </div>

      <label className="search">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-3.5-3.5" />
        </svg>
        <input placeholder="Rechercher un joueur, une alliance..." />
      </label>

      <button className="icon-btn" type="button" aria-label="Notifications">
        <span className="dot" />
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
      </button>

      <div className="avatar">{initial}</div>
    </header>
  )
}
