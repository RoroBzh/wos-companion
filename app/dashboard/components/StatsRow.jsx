'use client'

import CountUp from './CountUp'

const STATS = [
  {
    tone: 'v',
    label: 'Puissance des héros',
    value: '9,4 M',
    delta: '▲ 2 héros au max',
    deltaTone: 'up',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="#15203a">
        <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" />
      </svg>
    ),
  },
  {
    tone: 'c',
    label: 'Rang serveur',
    value: '#37',
    delta: '▲ 3 places',
    deltaTone: 'up',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#15203a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 21V11M12 21V3M16 21v-6" />
      </svg>
    ),
  },
  {
    tone: 'm',
    label: 'Alliance · GLA',
    value: '#4',
    delta: '▼ 1 place',
    deltaTone: 'down',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#15203a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 5a3 3 0 0 1 0 6" />
      </svg>
    ),
  },
  {
    tone: 'a',
    label: 'Événements actifs',
    value: '5',
    delta: '2 se terminent bientôt',
    deltaTone: 'up',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#15203a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
]

export default function StatsRow() {
  return (
    <section className="stats">
      {STATS.map((s, i) => (
        <div className="card stat reveal" key={s.label}>
          <div className={`ic ${s.tone}`}>{s.icon}</div>
          <div className="lbl">{s.label}</div>
          <div className="val">
            <CountUp value={s.value} delay={400 + i * 90} />
          </div>
          <div className={`delta ${s.deltaTone}`}>{s.delta}</div>
        </div>
      ))}
    </section>
  )
}
