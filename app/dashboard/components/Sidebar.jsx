'use client'

import { useState } from 'react'

const NAV = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="8.5" height="8.5" rx="2.6" />
        <rect x="13.5" y="3" width="7.5" height="5.5" rx="2.2" opacity=".4" />
        <rect x="13.5" y="10.5" width="7.5" height="10.5" rx="2.6" />
        <rect x="3" y="13.5" width="8.5" height="7.5" rx="2.2" opacity=".4" />
      </svg>
    ),
  },
  {
    key: 'classement',
    label: 'Classement',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 1.8l1.45 2.95 3.25.47-2.35 2.3.55 3.24L11 9.2 8.1 10.76l.55-3.24L6.3 5.22l3.25-.47z" />
        <rect x="9" y="12" width="6" height="9.2" rx="1.5" />
        <rect x="2.6" y="15" width="5.2" height="6.2" rx="1.5" opacity=".4" />
        <rect x="16.2" y="13.8" width="5.2" height="7.4" rx="1.5" opacity=".4" />
      </svg>
    ),
  },
  {
    key: 'evenements',
    label: 'Événements',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="4.5" width="18" height="16.5" rx="3.6" opacity=".4" />
        <path d="M3 8.1c0-2 1.6-3.6 3.6-3.6h10.8c2 0 3.6 1.6 3.6 3.6v1.4H3z" />
        <rect x="6.8" y="2.2" width="2.5" height="5" rx="1.25" />
        <rect x="14.7" y="2.2" width="2.5" height="5" rx="1.25" />
        <circle cx="12" cy="15.4" r="2.5" />
      </svg>
    ),
  },
  {
    key: 'conseils',
    label: 'Conseils',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.2a6.8 6.8 0 0 0-4.2 12.15c.62.49 1.05 1.2 1.13 1.99l.05.46h6.04l.05-.46c.08-.79.5-1.5 1.13-1.99A6.8 6.8 0 0 0 12 2.2z" />
        <rect x="8.8" y="18" width="6.4" height="2.3" rx="1.15" opacity=".45" />
        <rect x="9.9" y="20.8" width="4.2" height="1.8" rx=".9" opacity=".45" />
      </svg>
    ),
  },
  {
    key: 'amis',
    label: 'Amis',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <circle cx="16.6" cy="8" r="2.9" opacity=".4" />
        <path d="M18.2 13.3c2.6.4 4.6 2.5 4.6 5.1 0 .6-.5 1.1-1.1 1.1h-2.4c.1-2.2-.4-4.3-1.1-6.2z" opacity=".4" />
        <circle cx="9.4" cy="7.6" r="3.9" />
        <path d="M2 19.7C2 15.8 5.3 13.1 9.4 13.1s7.4 2.7 7.4 6.6c0 .66-.54 1.2-1.2 1.2H3.2C2.54 20.9 2 20.36 2 19.7z" />
      </svg>
    ),
  },
  {
    key: 'reglages',
    label: 'Réglages',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="5.4" width="18" height="2.5" rx="1.25" opacity=".4" />
        <rect x="3" y="10.75" width="18" height="2.5" rx="1.25" opacity=".4" />
        <rect x="3" y="16.1" width="18" height="2.5" rx="1.25" opacity=".4" />
        <circle cx="8" cy="6.65" r="3.1" />
        <circle cx="16" cy="12" r="3.1" />
        <circle cx="10" cy="17.35" r="3.1" />
      </svg>
    ),
  },
]

export default function Sidebar({ vipLevel = 10 }) {
  const [active, setActive] = useState('dashboard')

  return (
    <aside className="sidebar">
      <div className="brand-row">
        <div className="logo">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="#15203a" aria-label="WOS Companion">
            <path d="M16 2.2 L18.7 12.2 L28.8 16 L18.7 19.8 L16 29.8 L13.3 19.8 L3.2 16 L13.3 12.2 Z" />
            <circle cx="25.4" cy="7" r="2.15" />
          </svg>
        </div>
        <span className="brand-name">WOS Companion</span>
      </div>

      <nav className="nav">
        {NAV.map((item) => (
          <a
            key={item.key}
            className={item.key === active ? 'active' : undefined}
            onClick={() => setActive(item.key)}
          >
            {item.icon}
            <span className="lbl">{item.label}</span>
          </a>
        ))}
      </nav>

      <a className="vip" href="/vip" title="Centre VIP">
        <div className="crown">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#15203a">
            <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
          </svg>
        </div>
        <span>
          <b>VIP {vipLevel}</b>
          <br />
          Centre VIP
        </span>
      </a>
    </aside>
  )
}
