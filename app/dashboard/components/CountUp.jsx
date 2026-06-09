'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Compteur animé qui part de 0 et atteint `value`.
 * Conserve le formatage d'origine (séparateur décimal, préfixe, suffixe)
 * en parsant la chaîne fournie — ex : "42,8 M", "#37", "1,9M".
 */
export default function CountUp({ value, duration = 1100, delay = 350, className }) {
  const [text, setText] = useState(String(value))
  const rafRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const raw = String(value).trim()
    const match = raw.match(/^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/)
    if (!match) {
      setText(raw)
      return
    }

    const prefix = match[1]
    const numStr = match[2]
    const suffix = match[3]
    const decimals = (numStr.split(/[.,]/)[1] || '').length
    const sep = numStr.indexOf(',') >= 0 ? ',' : '.'
    const target = parseFloat(numStr.replace(',', '.'))

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(raw)
      return
    }

    const fmt = (v) => {
      let s = v.toFixed(decimals)
      if (sep === ',') s = s.replace('.', ',')
      return prefix + s + suffix
    }

    setText(fmt(0))
    let start = null
    const tick = (now) => {
      if (start === null) start = now
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setText(fmt(target * eased))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
      else setText(prefix + numStr + suffix)
    }

    timeoutRef.current = setTimeout(() => {
      rafRef.current = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(timeoutRef.current)
      cancelAnimationFrame(rafRef.current)
    }
  }, [value, duration, delay])

  return <span className={className}>{text}</span>
}
