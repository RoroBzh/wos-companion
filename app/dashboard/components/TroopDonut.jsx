'use client'

import { useEffect, useState } from 'react'
import CountUp from './CountUp'

const SEGMENTS = [
  { color: '#9b8cff', name: 'Infanterie', pct: 47, dash: '47 53', offset: 0 },
  { color: '#67e8f9', name: 'Lanciers', pct: 33, dash: '33 67', offset: -47 },
  { color: '#7ee0c6', name: 'Archers', pct: 20, dash: '20 80', offset: -80 },
]

export default function TroopDonut() {
  const [drawn, setDrawn] = useState(false)

  // Dessine les arcs après montage (transition CSS sur stroke-dasharray)
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 450)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="card panel reveal">
      <div className="panel-head">
        <div>
          <h3>Répartition des troupes</h3>
          <div className="sub">par type</div>
        </div>
      </div>

      <div className="donut-wrap">
        <div className="donut">
          <svg viewBox="0 0 42 42" width="160" height="160">
            <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="5" />
            {SEGMENTS.map((s) => (
              <circle
                key={s.name}
                className="seg-arc"
                cx="21"
                cy="21"
                r="15.9"
                fill="none"
                stroke={s.color}
                strokeWidth="5"
                strokeDasharray={drawn ? s.dash : '0 100'}
                strokeDashoffset={s.offset}
                strokeLinecap="round"
                transform="rotate(-90 21 21)"
              />
            ))}
          </svg>
          <div className="center">
            <b>
              <CountUp value="1,9M" />
            </b>
            <small>troupes</small>
          </div>
        </div>

        <div className="legend">
          {SEGMENTS.map((s) => (
            <div className="row" key={s.name}>
              <span className="k" style={{ background: s.color }} />
              <span className="name">{s.name}</span>
              <span className="pct">{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
