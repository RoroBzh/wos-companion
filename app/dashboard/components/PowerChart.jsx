'use client'

import { useEffect, useRef, useState } from 'react'

const DATA = [54, 38, 66, 48, 72, 60, 88]
const LABELS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const RANGES = ['Semaine', 'Mois', 'Saison']

export default function PowerChart() {
  const [range, setRange] = useState('Semaine')
  const [shown, setShown] = useState(false)
  const timers = useRef([])

  // Déclenche l'animation de montée des barres, en cascade
  useEffect(() => {
    setShown(false)
    timers.current.forEach(clearTimeout)
    timers.current = DATA.map((_, i) =>
      setTimeout(() => setShown(true), 120 + i * 70)
    )
    return () => timers.current.forEach(clearTimeout)
  }, [range])

  return (
    <div className="card panel reveal">
      <div className="panel-head">
        <div>
          <h3>Progression de puissance</h3>
          <div className="sub">7 derniers jours</div>
        </div>
        <div className="seg">
          {RANGES.map((r) => (
            <button key={r} className={r === range ? 'on' : undefined} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="bars">
        {DATA.map((v, i) => {
          const isLast = i === DATA.length - 1
          const dim = !isLast && i % 2 === 1
          return (
            <div className="bar-col" key={LABELS[i]}>
              <div
                className={`bar${dim ? ' dim' : ''}${shown ? ' shown' : ''}`}
                style={{ height: `${Math.round((v / 100) * 176)}px` }}
              />
              <span>{LABELS[i]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
