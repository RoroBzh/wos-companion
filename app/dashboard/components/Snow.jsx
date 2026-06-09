'use client'

import { useEffect, useState } from 'react'

/**
 * Neige d'ambiance globale. Les flocons sont générés côté client (après montage)
 * pour éviter tout décalage d'hydratation lié au Math.random().
 */
export default function Snow({ count = 60 }) {
  const [flakes, setFlakes] = useState([])

  useEffect(() => {
    const next = Array.from({ length: count }, () => {
      const size = 2 + Math.random() * 5
      return {
        left: `${(Math.random() * 100).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        dx: `${(Math.random() * 64 - 32).toFixed(0)}px`,
        op: (0.22 + Math.random() * 0.5).toFixed(2),
        duration: `${(7 + Math.random() * 9).toFixed(1)}s`,
        delay: `${(-Math.random() * 16).toFixed(1)}s`,
      }
    })
    setFlakes(next)
  }, [count])

  return (
    <div className="app-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <i
          key={i}
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            '--dx': f.dx,
            '--op': f.op,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  )
}
