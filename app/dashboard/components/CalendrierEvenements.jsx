'use client'

import { useState } from 'react'

const EVENEMENTS = [
  { nom: 'Bear Hunt', couleur: 'bg-orange-500', textColor: 'text-orange-400', jour: 2, duree: 2, emoji: '🐻' },
  { nom: 'Wild Brawl', couleur: 'bg-purple-500', textColor: 'text-purple-400', jour: 5, duree: 2, emoji: '⚔️' },
  { nom: 'Festival of Ice', couleur: 'bg-blue-500', textColor: 'text-blue-400', jour: 8, duree: 3, emoji: '❄️' },
  { nom: 'State of Power', couleur: 'bg-red-500', textColor: 'text-red-400', jour: 12, duree: 1, emoji: '🏆' },
  { nom: 'Alliance Duel', couleur: 'bg-green-500', textColor: 'text-green-400', jour: 15, duree: 2, emoji: '🤝' },
  { nom: 'Grow Your Heroes', couleur: 'bg-yellow-500', textColor: 'text-yellow-400', jour: 18, duree: 3, emoji: '⭐' },
  { nom: 'Bear Hunt', couleur: 'bg-orange-500', textColor: 'text-orange-400', jour: 22, duree: 2, emoji: '🐻' },
  { nom: 'Polar Terror', couleur: 'bg-cyan-500', textColor: 'text-cyan-400', jour: 25, duree: 2, emoji: '🌨️' },
  { nom: 'Wild Brawl', couleur: 'bg-purple-500', textColor: 'text-purple-400', jour: 28, duree: 2, emoji: '⚔️' },
]

const JOURS_SEMAINE = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
]

export default function CalendrierEvenements() {
  const aujourdHui = new Date()
  const [moisActuel, setMoisActuel] = useState(aujourdHui.getMonth())
  const [anneeActuelle, setAnneeActuelle] = useState(aujourdHui.getFullYear())
  const [jourSelectionne, setJourSelectionne] = useState(null)

  const moisPrecedent = () => {
    if (moisActuel === 0) {
      setMoisActuel(11)
      setAnneeActuelle(anneeActuelle - 1)
    } else {
      setMoisActuel(moisActuel - 1)
    }
    setJourSelectionne(null)
  }

  const moisSuivant = () => {
    if (moisActuel === 11) {
      setMoisActuel(0)
      setAnneeActuelle(anneeActuelle + 1)
    } else {
      setMoisActuel(moisActuel + 1)
    }
    setJourSelectionne(null)
  }

  const premierJour = new Date(anneeActuelle, moisActuel, 1).getDay()
  const decalage = premierJour === 0 ? 6 : premierJour - 1
  const nbJours = new Date(anneeActuelle, moisActuel + 1, 0).getDate()

  const jours = Array.from({ length: decalage }, () => null)
    .concat(Array.from({ length: nbJours }, (_, index) => index + 1))

  const evenementsMois = EVENEMENTS.filter(event => event.jour >= 1 && event.jour <= nbJours)

  const selectedEvents = jourSelectionne
    ? evenementsMois.filter(event => event.jour === jourSelectionne)
    : []

  return (
    <section className="bg-gray-950 text-white rounded-3xl p-6 shadow-xl shadow-black/40">
      <div className="flex flex-col gap-6 sm:gap-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Calendrier des événements</p>
            <h2 className="text-2xl font-semibold">{MOIS[moisActuel]} {anneeActuelle}</h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={moisPrecedent}
              className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-2 text-sm text-white transition hover:border-blue-500"
            >
              Précédent
            </button>
            <button
              type="button"
              onClick={moisSuivant}
              className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-2 text-sm text-white transition hover:border-blue-500"
            >
              Suivant
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
          {JOURS_SEMAINE.map(jour => (
            <div key={jour}>{jour}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {jours.map((jour, index) => {
            if (!jour) {
              return <div key={`empty-${index}`} className="h-20 rounded-2xl bg-gray-900" />
            }

            const jourAujourdhui =
              jour === aujourdHui.getDate() &&
              moisActuel === aujourdHui.getMonth() &&
              anneeActuelle === aujourdHui.getFullYear()

            const jourEvents = evenementsMois.filter(event => event.jour === jour)
            const estSelectionne = jourSelectionne === jour

            return (
              <button
                key={jour}
                type="button"
                onClick={() => setJourSelectionne(jour)}
                className={`group flex h-20 flex-col items-center justify-between rounded-3xl border px-2 py-3 text-left transition ${
                  estSelectionne ? 'border-blue-500 bg-blue-500/10' : 'border-gray-800 bg-gray-900 hover:border-blue-500'
                }`}
              >
                <span className={`text-sm ${jourAujourdhui ? 'text-blue-300' : 'text-gray-200'}`}>
                  {jour}
                </span>
                <div className="flex flex-col items-center gap-1">
                  {jourEvents.slice(0, 2).map(event => (
                    <span
                      key={event.nom}
                      className={`rounded-full px-2 py-1 text-[0.65rem] font-semibold ${event.couleur} ${event.textColor}`}
                    >
                      {event.emoji}
                    </span>
                  ))}
                  {jourEvents.length > 2 && (
                    <span className="text-[0.65rem] text-gray-400">+{jourEvents.length - 2}</span>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-5">
          <h3 className="text-lg font-semibold">Détails</h3>
          {jourSelectionne ? (
            selectedEvents.length > 0 ? (
              <div className="mt-4 space-y-3">
                {selectedEvents.map(event => (
                  <div key={event.nom} className="rounded-2xl border border-gray-800 bg-gray-950 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.16em] text-gray-400">{event.emoji} {event.nom}</p>
                        <p className="mt-1 text-sm text-gray-300">Jour {event.jour} • {event.duree} jour{event.duree > 1 ? 's' : ''}</p>
                      </div>
                      <span className={`${event.couleur} ${event.textColor} rounded-full px-3 py-1 text-xs font-semibold`}>{event.emoji}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-gray-400">Aucun événement prévu pour ce jour.</p>
            )
          ) : (
            <p className="mt-4 text-sm text-gray-400">Sélectionne un jour pour voir les événements.</p>
          )}
        </div>
      </div>
    </section>
  )
}
