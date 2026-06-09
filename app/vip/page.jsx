'use client'

import { useEffect, useRef, useState } from 'react'
import './vip.css'
import '../vip-banners.css'
import Emblems from './components/Emblems'
import {
  VIP_KEY,
  DEFAULT_STATE,
  LEVELS,
  REWARDS,
  BANNERS,
  CHAT_BGS,
  EMBLEMS,
  SHOP,
  NAME_FONTS,
  COLOR_PAIRS,
  fmt,
  levelFromPoints,
  levelNum,
  progressToNext,
  isMax,
  bannerUnlocked,
  chatUnlocked,
  nameColor,
  nameGradient,
  fontUnlocked,
  fontCss,
} from '../../lib/vip'

const crown = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
  </svg>
)
const lockSvg = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
)
const checkSvg = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#15203a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l5 5 9-10" />
  </svg>
)
const perkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#15203a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" />
  </svg>
)
const Emblem = ({ id }) => (
  <svg>
    <use href={`#em-${id}`} />
  </svg>
)

export default function VipPage() {
  const [vip, setVip] = useState(DEFAULT_STATE)
  const [hydrated, setHydrated] = useState(false)
  const [avatar, setAvatar] = useState('/assets/avatar-etincelle.png')
  const [customBg, setCustomBg] = useState(null)
  const [now, setNow] = useState(() => Date.now())
  const [toast, setToast] = useState('')
  const [fillW, setFillW] = useState(0)

  const toastTimer = useRef(null)
  const msRef = useRef(null)
  const fileRef = useRef(null)

  // Hydratation depuis localStorage (après montage pour éviter le mismatch SSR)
  useEffect(() => {
    let s = {}
    try {
      s = JSON.parse(localStorage.getItem(VIP_KEY)) || {}
    } catch {}
    const merged = { ...DEFAULT_STATE, ...s }
    if (!merged.shopStart) merged.shopStart = Date.now()
    localStorage.setItem(VIP_KEY, JSON.stringify(merged))
    setVip(merged)
    const av = localStorage.getItem('wos_avatar')
    if (av) setAvatar(av)
    setCustomBg(localStorage.getItem('wos_herobg'))
    setHydrated(true)
  }, [])

  // Timers de la boutique
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  // Animation de la barre de progression (0 → pct ; re-anime à chaque gain)
  useEffect(() => {
    const t = setTimeout(() => setFillW(progressToNext(vip.points).pct), 60)
    return () => clearTimeout(t)
  }, [vip.points])

  // Défilement vers le prochain palier
  useEffect(() => {
    const host = msRef.current
    if (!host) return
    const nextEl = host.querySelector('.ms.next') || host.querySelector('.ms')
    if (nextEl) host.scrollLeft = Math.max(0, nextEl.offsetLeft - 140)
  }, [vip.points, hydrated])

  function update(patch) {
    setVip((prev) => {
      const next = { ...prev, ...patch }
      localStorage.setItem(VIP_KEY, JSON.stringify(next))
      return next
    })
  }

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }

  const lv = levelFromPoints(vip.points)
  const lvNum = levelNum(vip.points)
  const prog = progressToNext(vip.points)
  const max = isMax(vip.points)

  /* ---------- actions ---------- */
  function earn() {
    setVip((prev) => {
      const before = levelNum(prev.points)
      const next = { ...prev, points: prev.points + 2500 }
      const after = levelNum(next.points)
      localStorage.setItem(VIP_KEY, JSON.stringify(next))
      showToast(after > before ? `🎉 Niveau VIP ${after} atteint !` : '+2 500 points VIP')
      return next
    })
  }
  function reset() {
    update({ points: 0, banner: 'aurore', chat: 'default', nameFont: 'fredoka' })
    try {
      localStorage.removeItem('wos_herobg')
    } catch {}
    setCustomBg(null)
    showToast('Progression réinitialisée')
  }
  function equipBanner(b) {
    if (!bannerUnlocked(b.id, vip.points)) {
      showToast(`Bannière « ${b.name} » — atteins VIP ${b.minVip}`)
      return
    }
    update({ banner: b.id })
    showToast(`Bannière « ${b.name} » équipée`)
  }
  function onPickCustom() {
    if (lvNum < 10) {
      showToast('Image perso — atteins VIP 10')
      return
    }
    fileRef.current?.click()
  }
  function onFile(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => {
      try {
        localStorage.setItem('wos_herobg', r.result)
      } catch {
        showToast('Image trop lourde')
        return
      }
      setCustomBg(r.result)
      update({ banner: 'custom' })
      showToast('Image perso équipée ✓')
    }
    r.readAsDataURL(f)
  }
  function equipChat(c) {
    if (!chatUnlocked(c.id, vip.points)) {
      showToast(`Fond « ${c.name} » — atteins VIP ${c.minVip}`)
      return
    }
    update({ chat: c.id })
    showToast(`Fond de tchat « ${c.name} » activé`)
  }
  function pickFont(f) {
    if (!fontUnlocked(vip.points)) {
      showToast('Polices de pseudo — atteins VIP 10')
      return
    }
    update({ nameFont: f.id })
    showToast(`Police « ${f.name} » appliquée`)
  }

  /* ---------- styles dérivés ---------- */
  const grad = nameGradient(vip.points)
  const col = nameColor(vip.points)
  const nameStyle = {
    fontFamily: fontUnlocked(vip.points) ? fontCss(vip.nameFont) : 'var(--font-display), sans-serif',
    ...(grad ? { backgroundImage: grad } : col ? { color: col } : {}),
  }
  const tagClass = 'vip-tag' + (col === '#67e8f9' ? ' t-cyan' : col === '#9b8cff' ? ' t-violet' : '')

  // Aperçu de la bannière équipée
  const equipped = BANNERS.find((b) => b.id === vip.banner) || BANNERS[0]
  const isCustomBanner = vip.banner === 'custom'
  const bprevClass = isCustomBanner ? 'bprev card' : `bprev card wbanner ${equipped.cls}`
  const bprevStyle =
    isCustomBanner
      ? { background: customBg ? `center/cover no-repeat url("${customBg}")` : '#1d2347' }
      : equipped.id === 'aurore'
      ? { '--c1': vip.bcolors[0], '--c2': vip.bcolors[1] }
      : undefined

  // Avantages actifs (perks débloqués)
  const perks = []
  for (let i = 1; i <= lvNum; i++) {
    ;(REWARDS[i] || []).forEach((r) => {
      if (r.type === 'perk') perks.push({ ...r, lvl: i })
    })
  }

  function nameColorNote() {
    if (lvNum >= 14) return <>Ton pseudo est <b style={{ color: '#ff9bc4' }}>rose légendaire</b> (débloqué VIP 14).</>
    if (lvNum >= 10) return <>Ton pseudo est <b style={{ color: '#ffd27a' }}>doré</b> (débloqué VIP 10).</>
    if (lvNum >= 5) return <>Ton pseudo est <b style={{ color: '#67e8f9' }}>cyan</b> (débloqué VIP 5).</>
    return 'La couleur du pseudo se débloque à VIP 5 (cyan), VIP 10 (doré) et VIP 14 (rose).'
  }

  function remaining(it) {
    const ends = vip.shopStart + it.endsInH * 3600 * 1000
    let ms = ends - now
    if (ms <= 0) return { text: 'Terminé', urgent: true }
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    const s = Math.floor((ms % 60000) / 1000)
    return {
      text: h >= 1 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m ${String(s).padStart(2, '0')}s`,
      urgent: h < 12,
    }
  }

  return (
    <div className="wos-vip">
      <Emblems />
      <div className="wrap">
        <div className="top">
          <a className="back" href="/dashboard">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            Dashboard
          </a>
          <div className="brand">
            <div className="logo">
              <svg viewBox="0 0 32 32" width="22" height="22" fill="#15203a">
                <path d="M16 2.2 L18.7 12.2 L28.8 16 L18.7 19.8 L16 29.8 L13.3 19.8 L3.2 16 L13.3 12.2 Z" />
                <circle cx="25.4" cy="7" r="2.15" />
              </svg>
            </div>
            Centre VIP
          </div>
        </div>

        {/* VIP hero */}
        <section className="card vhero">
          <div className="vhero-top">
            <div className="vbadge">
              <svg viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="vg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffe6a6" />
                    <stop offset="1" stopColor="#ffb27a" />
                  </linearGradient>
                </defs>
                <path d="M60 4 L106 28 V72 C106 96 86 110 60 116 C34 110 14 96 14 72 V28 Z" fill="url(#vg)" stroke="rgba(255,255,255,.5)" strokeWidth="2" />
                <path d="M60 12 L99 32 V71 C99 91 82 103 60 108 C38 103 21 91 21 71 V32 Z" fill="none" stroke="rgba(58,44,20,.25)" strokeWidth="1.5" />
              </svg>
              <div className="vnum">
                <small>NIVEAU</small>
                <b>{lv.lvl}</b>
              </div>
            </div>
            <div className="vhero-info">
              <div className="vtitle">VIP {lv.lvl} · {lv.title}</div>
              <div className="vsub">
                {max
                  ? 'Niveau maximum atteint — tu es une Divinité du Givre ❄️'
                  : `Plus que ${fmt(prog.toNext)} points pour atteindre le niveau ${lv.lvl + 1}.`}
              </div>
              <div className="vpoints">💎 Points VIP : <b>{fmt(vip.points)}</b></div>
            </div>
          </div>

          <div className="vprog-wrap">
            <div className="vprog-meta">
              <span>VIP {lv.lvl}</span>
              <span className="nx">{max ? 'MAX' : `VIP ${lv.lvl + 1} · ${fmt(prog.toNext)} pts restants`}</span>
            </div>
            <div className="vprog">
              <div className="fill" style={{ width: `${fillW}%` }} />
            </div>
            <div className="milestones" ref={msRef}>
              {LEVELS.slice(1).map((L) => {
                const rew = REWARDS[L.lvl] || []
                const done = lvNum >= L.lvl
                const next = lvNum + 1 === L.lvl
                return (
                  <div key={L.lvl} className={'ms' + (done ? ' done' : '') + (next ? ' next' : '')}>
                    <div className="mlv">VIP {L.lvl}</div>
                    <div className="mrew">
                      {rew.length ? rew.map((r, i) => <span key={i}>{r.label}{i < rew.length - 1 ? <br /> : null}</span>) : '—'}
                    </div>
                    {done && <div className="mtick">{checkSvg}</div>}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="earn">
            <span>Gagne des points VIP en jouant, en te connectant et via le Passe.</span>
            <button onClick={earn}>+ 2 500 points (démo)</button>
            <button className="ghost" onClick={reset}>Réinitialiser</button>
          </div>
        </section>

        {/* Avantages */}
        <section className="sec">
          <div className="sec-head">
            <h2>Mes avantages VIP</h2>
            <span className="hint">
              {perks.length ? `${perks.length} avantage(s) actif(s)` : 'Atteins VIP 1 pour débloquer tes premiers avantages'}
            </span>
          </div>
          <div className="perks">
            {perks.length ? (
              perks.map((pk, i) => (
                <div className="perk" key={i}>
                  <div className="pic">{perkIcon}</div>
                  <div>
                    <b>{pk.label}</b>
                    <span>Débloqué au niveau VIP {pk.lvl}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="perk" style={{ gridColumn: '1/-1' }}>
                <div className="pic">{perkIcon}</div>
                <div>
                  <b>Aucun avantage actif</b>
                  <span>Gagne des points VIP pour débloquer des bonus.</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bannière de profil */}
        <section className="sec">
          <div className="sec-head">
            <h2>Ma bannière de profil</h2>
            <span className="hint">Aperçu en direct</span>
          </div>
          <div className={bprevClass} style={bprevStyle}>
            <div className="pp">
              <div className="ava">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar} alt="Avatar" />
              </div>
              <div className="who">
                <div className="nm">
                  <b className={grad ? 'name-grad' : undefined} style={nameStyle}>Aria</b>
                  <span className={tagClass}>{crown} VIP {lvNum}</span>
                </div>
                <div className="meta">🔥 Chaudière FC4 · Alliance GLA</div>
              </div>
            </div>
            {!isCustomBanner && equipped.id === 'aurore' && (
              <div className="wb-emblem" style={{ color: 'rgba(255,255,255,.9)' }}>
                <Emblem id={vip.emblem} />
              </div>
            )}
          </div>

          <div className="gal" style={{ marginTop: 14 }}>
            {BANNERS.map((b) => {
              const unlocked = bannerUnlocked(b.id, vip.points)
              const sel = vip.banner === b.id
              return (
                <div
                  key={b.id}
                  className={'git' + (sel ? ' sel' : '') + (unlocked ? '' : ' locked')}
                  onClick={() => equipBanner(b)}
                >
                  <div className={`preview wbanner ${b.cls}`} />
                  <span className="equipped">ÉQUIPÉE</span>
                  <div className="lock">{lockSvg}</div>
                  <div className="cap">
                    <b>{b.name}</b>
                    {b.free ? (
                      <span className="req" style={{ color: 'var(--mint)' }}>GRATUIT</span>
                    ) : unlocked ? null : (
                      <span className="req">VIP {b.minVip}</span>
                    )}
                  </div>
                </div>
              )
            })}
            {/* Image perso (VIP 10) */}
            <div
              className={'git' + (isCustomBanner ? ' sel' : '') + (lvNum >= 10 ? '' : ' locked')}
              onClick={onPickCustom}
            >
              <div className="preview" style={{ display: 'grid', placeItems: 'center', background: 'radial-gradient(120% 120% at 30% 20%,#3a2f70,#1d2950)' }}>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#cfcbe9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="M21 16l-5-5L5 20" />
                </svg>
              </div>
              <span className="equipped">ÉQUIPÉE</span>
              <div className="lock">{lockSvg}</div>
              <div className="cap">
                <b>Image perso</b>
                <span className="req" style={lvNum >= 10 ? { color: 'var(--mint)' } : undefined}>VIP 10</span>
              </div>
            </div>
          </div>
          <input type="file" ref={fileRef} accept="image/*" hidden onChange={onFile} />

          {/* Personnalisation de la bannière gratuite */}
          <div className="custom">
            <div className="card cpanel">
              <h4>Bannière gratuite — personnalise-la</h4>
              <div className="clabel">COULEURS</div>
              <div className="swatches">
                {COLOR_PAIRS.map((pair, i) => (
                  <div
                    key={i}
                    className={'sw' + (vip.bcolors[0] === pair[0] && vip.bcolors[1] === pair[1] ? ' sel' : '')}
                    style={{ background: `linear-gradient(120deg,${pair[0]},${pair[1]})` }}
                    onClick={() => update({ bcolors: pair })}
                  />
                ))}
              </div>
              <div className="clabel">LOGO / EMBLÈME</div>
              <div className="emblems">
                {EMBLEMS.map((e) => (
                  <div
                    key={e.id}
                    className={'em' + (vip.emblem === e.id ? ' sel' : '')}
                    title={e.name}
                    onClick={() => update({ emblem: e.id })}
                  >
                    <Emblem id={e.id} />
                  </div>
                ))}
              </div>
            </div>
            <div className="card cpanel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 12, textAlign: 'center' }}>
              <div className="wbanner wb-aurore" style={{ height: 120, width: '100%', '--c1': vip.bcolors[0], '--c2': vip.bcolors[1] }}>
                <div className="wb-emblem" style={{ color: 'rgba(255,255,255,.92)' }}>
                  <Emblem id={vip.emblem} />
                </div>
              </div>
              <button className="applyfree" onClick={() => { update({ banner: 'aurore' }); showToast('Bannière gratuite équipée') }}>
                Utiliser cette bannière
              </button>
            </div>
          </div>
        </section>

        {/* Style du pseudo */}
        <section className="sec">
          <div className="sec-head">
            <h2>Style du pseudo</h2>
            <span className="hint">{fontUnlocked(vip.points) ? 'Polices débloquées' : 'Police par défaut · personnalisable dès VIP 10'}</span>
          </div>
          <div className="card cpanel">
            <div className="clabel">
              POLICE D&apos;ÉCRITURE{' '}
              {!fontUnlocked(vip.points) && <span style={{ color: 'var(--amber)' }}>🔒 VIP 10</span>}
            </div>
            <div className="fontpick">
              {NAME_FONTS.map((f) => (
                <div
                  key={f.id}
                  className={'fopt' + (vip.nameFont === f.id ? ' sel' : '') + (fontUnlocked(vip.points) ? '' : ' locked')}
                  style={{ fontFamily: f.css }}
                  onClick={() => pickFont(f)}
                >
                  Aria<small>{f.name}</small>
                </div>
              ))}
            </div>
            <div className="clabel" style={{ marginTop: 16 }}>COULEUR DU PSEUDO</div>
            <div className="namecolor-note">{nameColorNote()}</div>
          </div>
        </section>

        {/* Fonds de tchat */}
        <section className="sec">
          <div className="sec-head">
            <h2>Fonds d&apos;écran du tchat</h2>
            <span className="hint">Débloqués par niveau VIP</span>
          </div>
          <div className="gal">
            {CHAT_BGS.map((c) => {
              const unlocked = chatUnlocked(c.id, vip.points)
              const sel = vip.chat === c.id
              return (
                <div key={c.id} className={'git' + (sel ? ' sel' : '') + (unlocked ? '' : ' locked')} onClick={() => equipChat(c)}>
                  <div className="preview" style={{ background: c.css }} />
                  <span className="equipped">ACTIF</span>
                  <div className="lock">{lockSvg}</div>
                  <div className="cap">
                    <b>{c.name}</b>
                    {c.minVip === 0 ? (
                      <span className="req" style={{ color: 'var(--mint)' }}>GRATUIT</span>
                    ) : unlocked ? null : (
                      <span className="req">VIP {c.minVip}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Boutique */}
        <section className="sec">
          <div className="sec-head">
            <h2>Boutique exclusive</h2>
            <span className="hint">⏳ Offres limitées dans le temps</span>
          </div>
          <div className="shop">
            {SHOP.map((it) => {
              const r = remaining(it)
              return (
                <div className="card shop-it" key={it.id}>
                  <div className={`top-b wbanner ${it.banner}`}>
                    <span className="tag">{it.tag}</span>
                    <span className={'timer' + (r.urgent ? ' urgent' : '')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <circle cx="12" cy="13" r="8" />
                        <path d="M12 9v4l2.5 2M9 2h6" strokeLinecap="round" />
                      </svg>
                      <span>{r.text}</span>
                    </span>
                  </div>
                  <div className="body">
                    <span className="knd">{it.kind}</span>
                    <b>{it.name}</b>
                    <div className="buy">
                      <span className="price">{it.currency} {it.price}</span>
                      <button onClick={() => showToast(`« ${it.name} » ajouté au panier (démo)`)}>Acheter</button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <div className={'toast' + (toast ? ' show' : '')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5 9-10" />
        </svg>
        <span>{toast}</span>
      </div>
    </div>
  )
}
