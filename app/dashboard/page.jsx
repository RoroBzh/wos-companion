'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import HeroProfile from './components/HeroProfile'
import StatsRow from './components/StatsRow'
import PowerChart from './components/PowerChart'
import TroopDonut from './components/TroopDonut'
import EventList from './components/EventList'
import TipCard from './components/TipCard'
import Snow from './components/Snow'
import { VIP_KEY, DEFAULT_STATE, levelNum, nameColor, nameGradient } from '../../lib/vip'

export default function Dashboard() {
  const router = useRouter()
  const [profil, setProfil] = useState(null)
  const [vipPoints, setVipPoints] = useState(DEFAULT_STATE.points)

  // Profil local (issu de l'onboarding). Sinon, retour à l'onboarding.
  useEffect(() => {
    const data = localStorage.getItem('wos_profil')
    if (data) {
      setProfil(JSON.parse(data))
    } else {
      router.push('/onboarding')
    }
    // Niveau VIP partagé avec le Centre VIP (même état localStorage)
    try {
      const v = JSON.parse(localStorage.getItem(VIP_KEY))
      if (v && typeof v.points === 'number') setVipPoints(v.points)
    } catch {}
  }, [router])

  // Entrée en cascade : on révèle les blocs un à un une fois montés.
  useEffect(() => {
    if (!profil) return
    const els = Array.from(document.querySelectorAll('.wos-dash .reveal'))
    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const timers = els.map((el, i) => setTimeout(() => el.classList.add('in'), 70 * i))
    return () => timers.forEach(clearTimeout)
  }, [profil])

  if (!profil) {
    return (
      <main className="wos-dash" style={{ display: 'grid', placeItems: 'center' }}>
        <p style={{ color: 'var(--txt-mid)' }}>Chargement…</p>
      </main>
    )
  }

  const pseudo = profil.pseudo || 'Aria'
  const server = profil.server || '1842'
  const vipLevel = levelNum(vipPoints)

  return (
    <div className="wos-dash">
      <Snow />
      <div className="app">
        <Sidebar vipLevel={vipLevel} />

        <main className="main">
          <Topbar pseudo={pseudo} />
          <HeroProfile
            pseudo={pseudo}
            server={server}
            vipLevel={vipLevel}
            vipColor={nameColor(vipPoints)}
            vipGradient={nameGradient(vipPoints)}
          />

          <StatsRow />

          <section className="charts">
            <PowerChart />
            <TroopDonut />
          </section>

          <section className="bottom">
            <EventList />
            <TipCard />
          </section>
        </main>
      </div>
    </div>
  )
}
