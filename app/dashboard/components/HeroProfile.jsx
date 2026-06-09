'use client'

import { useEffect, useState } from 'react'
import CountUp from './CountUp'

const crown = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
  </svg>
)

export default function HeroProfile({
  pseudo = 'Aria',
  server = '1842',
  vipLevel = 10,
  vipColor = null,
  vipGradient = null,
  furnace = 'FC4',
  power = '42,8 M',
  powerDelta = '▲ 4,2% cette semaine',
  avatar = '/assets/avatar-etincelle.png',
}) {
  // Style du pseudo selon le niveau VIP (dégradé doré/rose, ou couleur unie cyan)
  const nameStyle = vipGradient ? { backgroundImage: vipGradient } : vipColor ? { color: vipColor } : {}
  const tagClass =
    'vip-tag' + (vipColor === '#67e8f9' ? ' t-cyan' : vipColor === '#9b8cff' ? ' t-violet' : '')
  const [flakes, setFlakes] = useState([])

  // Flocons internes au hero (générés après montage)
  useEffect(() => {
    const next = Array.from({ length: 16 }, () => {
      const size = 3 + Math.random() * 5
      return {
        left: `${(Math.random() * 100).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        drift: `${(Math.random() * 40 - 10).toFixed(0)}px`,
        duration: `${(5 + Math.random() * 5).toFixed(1)}s`,
        delay: `${(-Math.random() * 8).toFixed(1)}s`,
        opacity: (0.4 + Math.random() * 0.5).toFixed(2),
      }
    })
    setFlakes(next)
  }, [])

  return (
    <section className="card hero reveal">
      <div
        className="hero-banner"
        aria-hidden="true"
        style={{
          backgroundImage: 'url("/assets/hero-aurora.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-fx" aria-hidden="true">
        {flakes.map((f, i) => (
          <i
            key={i}
            style={{
              left: f.left,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              '--drift': f.drift,
              animationDuration: f.duration,
              animationDelay: f.delay,
            }}
          />
        ))}
      </div>
      <div className="shine" aria-hidden="true" />

      <div className="hero-tools">
        <button className="htool" type="button" title="Changer le fond">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="M21 16l-5-5L5 20" />
          </svg>
          Fond
        </button>
        <button className="htool" type="button" title="Cadre (abonnés)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <rect x="7" y="7" width="10" height="10" rx="1.5" />
          </svg>
          Cadre
        </button>
      </div>

      <div className="ph-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} alt={`Avatar de ${pseudo}`} />
        <button className="photo-edit" type="button" title="Changer d'avatar">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 4l5 5M4 20l1-4L16 5l3 3L8 19l-4 1z" />
          </svg>
        </button>
      </div>

      <div className="hero-txt">
        <span className="hello">Salut, te revoilà 👋 — Serveur #{server}</span>
        <div className="hero-id">
          <h2 className={vipGradient ? 'name-grad' : undefined} style={nameStyle}>
            {pseudo}
          </h2>
          <span className={tagClass}>
            {crown} VIP {vipLevel}
          </span>
          <span className="fc-chip">🔥 Chaudière {furnace}</span>
        </div>
        <div className="hero-power">
          <div className="pwr-lbl">PUISSANCE TOTALE</div>
          <div className="pwr-val">
            <CountUp value={power} />
            <em>{powerDelta}</em>
          </div>
        </div>
        <a className="btn" href="/questionnaire">
          Mes infos &amp; conseils
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
