'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import './intake.css'

/* Icônes inline (cohérentes avec le thème) */
const ic = {
  profil: (
    <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7z" /></svg>
  ),
  power: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" /></svg>
  ),
  troops: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="8" r="2.2" /><circle cx="17" cy="8" r="2.2" /><circle cx="12" cy="7" r="2.4" /><path d="M3 19c0-2.5 1.8-4.2 4-4.2M21 19c0-2.5-1.8-4.2-4-4.2M8 19c0-2.7 1.8-4.6 4-4.6s4 1.9 4 4.6" /></svg>
  ),
  rank: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21V11M12 21V3M16 21v-6" /></svg>
  ),
  alliance: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" /></svg>
  ),
  vip: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" /></svg>
  ),
  heroes: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5L12 21l-5-2.8 1-5.5-4-3.9 5.5-.8z" /></svg>
  ),
  bag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
  ),
}

const SHOTS = [
  {
    id: 'profil',
    required: true,
    title: 'Profil du Chef',
    icon: ic.profil,
    feeds: 'Pseudo, niveau de chaudière, puissance totale et numéro de serveur.',
    where: 'Touche ton avatar en haut à gauche de l’écran du jeu pour ouvrir ta carte de profil.',
  },
  {
    id: 'puissance',
    required: true,
    title: 'Détail de la puissance',
    icon: ic.power,
    feeds: 'Répartition de la puissance : héros, troupes et bâtiments.',
    where: 'Ouvre ton profil, puis touche ta Puissance pour afficher le détail.',
  },
  {
    id: 'troupes',
    required: true,
    title: 'Mes troupes',
    icon: ic.troops,
    feeds: 'Répartition par type (infanterie, lanciers, archers) et niveaux.',
    where: 'Écran Troupes / Déploiement, ou via ta forteresse : la liste de tes troupes par type.',
  },
  {
    id: 'classement',
    required: true,
    title: 'Classement de puissance',
    icon: ic.rank,
    feeds: 'Ton rang sur le serveur.',
    where: 'Classements → Puissance individuelle. Cadre bien la ligne où ton rang est surligné.',
  },
  {
    id: 'alliance',
    required: true,
    title: 'Alliance',
    icon: ic.alliance,
    feeds: 'Nom et tag de l’alliance, puissance d’alliance et ton rang interne.',
    where: 'Écran Alliance : la page d’accueil de l’alliance avec son nom/tag et ses membres.',
  },
  {
    id: 'vip',
    required: true,
    title: 'VIP',
    icon: ic.vip,
    feeds: 'Niveau et points VIP — débloque bannières, cadres et boutique du compagnon.',
    where: 'Touche l’icône VIP près de ton avatar pour ouvrir l’écran VIP.',
  },
  {
    id: 'heros',
    required: false,
    title: 'Mes héros',
    icon: ic.heroes,
    feeds: 'Liste et niveaux de tes héros — pour des conseils de priorité personnalisés.',
    where: 'Menu Héros : la grille de tes héros possédés.',
  },
  {
    id: 'inventaire',
    required: false,
    title: 'Sacoche / objets',
    icon: ic.bag,
    feeds: 'Accélérations et ressources — pour optimiser événements et dépenses.',
    where: 'Ouvre ta sacoche (objets) : accélérations, ressources et bons.',
  },
]

function UploadSlot({ shot, file, onSet, onClear }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)

  function handleFiles(list) {
    const f = list && list[0]
    if (!f || !f.type.startsWith('image/')) return
    onSet(shot.id, f)
  }

  return (
    <div className="card slot">
      <div className="slot-head">
        <div className="slot-ic">{shot.icon}</div>
        <div className="t">
          <b>{shot.title}</b>
          <span className={'req' + (shot.required ? '' : ' optional')}>
            {shot.required ? 'REQUIS' : 'OPTIONNEL'}
          </span>
        </div>
      </div>

      <div className="feeds">{shot.feeds}</div>

      <div className="where">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="10" r="3" />
          <path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z" />
        </svg>
        <span>{shot.where}</span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div
        className={'drop' + (file ? ' filled' : '') + (over ? ' over' : '')}
        onClick={() => !file && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          handleFiles(e.dataTransfer.files)
        }}
      >
        {file ? (
          <>
            <div className="ok-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="#15203a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5 9-10" />
              </svg>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={file.url} alt={shot.title} />
            <div className="slot-actions">
              <button className="sa-btn" type="button" onClick={() => inputRef.current?.click()}>
                Remplacer
              </button>
              <button className="sa-btn del" type="button" onClick={() => onClear(shot.id)}>
                Supprimer
              </button>
            </div>
          </>
        ) : (
          <div className="ph">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 20h16" />
            </svg>
            <b>Glisser une capture ici</b>
            <span>ou cliquer pour choisir</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ScreenshotIntake() {
  const router = useRouter()
  const [files, setFiles] = useState({}) // { [id]: { file, url, name } }
  const [submitted, setSubmitted] = useState(false)
  const filesRef = useRef(files)
  filesRef.current = files

  // Libère les object URLs au démontage
  useEffect(() => {
    return () => {
      Object.values(filesRef.current).forEach((f) => f?.url && URL.revokeObjectURL(f.url))
    }
  }, [])

  function setFile(id, file) {
    setFiles((prev) => {
      if (prev[id]?.url) URL.revokeObjectURL(prev[id].url)
      return { ...prev, [id]: { file, url: URL.createObjectURL(file), name: file.name } }
    })
  }
  function clearFile(id) {
    setFiles((prev) => {
      if (prev[id]?.url) URL.revokeObjectURL(prev[id].url)
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  const requiredShots = SHOTS.filter((s) => s.required)
  const requiredDone = requiredShots.filter((s) => files[s.id]).length
  const totalDone = SHOTS.filter((s) => files[s.id]).length
  const allRequired = requiredDone === requiredShots.length
  const pct = Math.round((requiredDone / requiredShots.length) * 100)

  function submit() {
    if (!allRequired) return
    // Métadonnées légères (les images iront vers Supabase Storage côté serveur plus tard).
    const provided = SHOTS.filter((s) => files[s.id]).map((s) => ({ id: s.id, name: files[s.id].name }))
    try {
      localStorage.setItem(
        'wos_screenshots',
        JSON.stringify({ provided, submittedAt: Date.now() })
      )
      // Profil minimal pour débloquer le tableau de bord ; les vraies valeurs
      // seront extraites des captures (puissance, serveur, pseudo…).
      const existing = JSON.parse(localStorage.getItem('wos_profil') || '{}')
      localStorage.setItem(
        'wos_profil',
        JSON.stringify({ ...existing, source: 'screenshots', submittedAt: Date.now() })
      )
    } catch {}
    setSubmitted(true)
  }

  if (submitted) {
    const providedTitles = SHOTS.filter((s) => files[s.id]).map((s) => s.title)
    return (
      <div className="wos-intake">
        <div className="wrap">
          <div className="card done">
            <div className="big">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5 9-10" />
              </svg>
            </div>
            <h1>Merci infiniment ! 💜</h1>
            <p>
              On a bien reçu tes {providedTitles.length} capture{providedTitles.length > 1 ? 's' : ''}. Grâce à toi,
              ton tableau de bord va se remplir tout seul — puissance, troupes, rang, alliance et VIP. Plus besoin de
              tout retaper à la main : tu joues, tu partages, on s’occupe du reste. ❄️
            </p>
            <div className="recap">
              {providedTitles.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <button className="submit" type="button" onClick={() => router.push('/dashboard')}>
              Voir mon tableau de bord
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="wos-intake">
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
            WOS Companion
          </div>
        </div>

        <section className="card intro">
          <h1>Tes infos, sans rien taper ✨</h1>
          <p>
            Fini le questionnaire à remplir ! Pour personnaliser ton compagnon, partage simplement quelques captures
            d’écran de ton jeu <b>Whiteout Survival</b>. On y lit tes statistiques publiques (puissance, troupes, rang,
            alliance, VIP) pour construire ton tableau de bord et tes conseils sur-mesure.
          </p>
          <div className="why">
            <span className="chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
              Rapide : 6 captures suffisent
            </span>
            <span className="chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22M5 8l7-7 7 7" /></svg>
              Glisser-déposer ou choisir
            </span>
            <span className="chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5z" /></svg>
              Aucune donnée sensible
            </span>
          </div>
        </section>

        <div className="progress-note">
          <span className="pct">{requiredDone}/{requiredShots.length} captures requises</span>
          <div className="pbar">
            <i style={{ width: `${pct}%` }} />
          </div>
          {totalDone > requiredDone && (
            <span className="status">+{totalDone - requiredDone} bonus 🎁</span>
          )}
        </div>

        <div className="seclabel">📌 INDISPENSABLES — pour faire fonctionner l’app</div>
        <div className="grid">
          {SHOTS.filter((s) => s.required).map((s) => (
            <UploadSlot key={s.id} shot={s} file={files[s.id]} onSet={setFile} onClear={clearFile} />
          ))}
        </div>

        <div className="seclabel opt">✨ EN BONUS — pour des conseils encore plus fins</div>
        <div className="grid">
          {SHOTS.filter((s) => !s.required).map((s) => (
            <UploadSlot key={s.id} shot={s} file={files[s.id]} onSet={setFile} onClear={clearFile} />
          ))}
        </div>

        <section className="card thanks">
          <div className="heart">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5.5 6 5.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.5 0 5 3.5 3.5 6.5C19 16.5 12 21 12 21z" />
            </svg>
          </div>
          <div className="tx">
            <b>Un grand merci, Chef ❄️</b>
            <p>
              Chaque capture que tu partages aide à rendre WOS Companion plus précis pour toute la communauté. C’est ta
              contribution qui fait vivre l’outil — on te remercie sincèrement de prendre ce petit moment.
            </p>
          </div>
        </section>

        <div className="privacy">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span>
            On n’utilise que les statistiques de jeu visibles sur tes captures. N’ajoute rien de personnel (e-mails,
            paiements…). Tu pourras retirer tes images à tout moment.
          </span>
        </div>

        <div className="submitbar">
          <span className="status">
            {allRequired ? (
              <>Tout est prêt — <b>{totalDone} capture(s)</b> à envoyer ✅</>
            ) : (
              <>Encore <b>{requiredShots.length - requiredDone}</b> capture(s) requise(s)</>
            )}
          </span>
          <button className="submit" type="button" disabled={!allRequired} onClick={submit}>
            Envoyer mes captures
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
