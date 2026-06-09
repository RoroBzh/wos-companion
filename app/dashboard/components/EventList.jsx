'use client'

const EVENTS = [
  {
    img: '/assets/evt-rally.png',
    name: 'Canyon de Glace',
    desc: "Rassemblement d'alliance · ×2 récompenses",
    when: 'Dans 2 h',
    soon: true,
  },
  {
    img: '/assets/evt-beasts.png',
    name: 'Frénésie des Bêtes',
    desc: 'Chasse aux mammouths gelés',
    when: 'Demain',
    soon: false,
  },
  {
    img: '/assets/evt-fortress.png',
    name: 'Crucible du Givre',
    desc: 'Conquête de forteresse inter-serveur',
    when: 'Sam. 20:00',
    soon: false,
  },
]

export default function EventList() {
  return (
    <div className="card panel reveal">
      <div className="section-title" style={{ marginBottom: 16 }}>
        Prochains événements <a>Voir tout</a>
      </div>
      <div className="list">
        {EVENTS.map((e) => (
          <div className="evt" key={e.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ph-evt" src={e.img} alt={e.name} />
            <div className="info">
              <b>{e.name}</b>
              <span>{e.desc}</span>
            </div>
            <div className={`when${e.soon ? ' soon' : ''}`}>{e.when}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
