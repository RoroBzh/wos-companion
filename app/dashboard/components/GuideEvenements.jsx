'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

export default function GuideEvenements() {
  const [loading, setLoading] = useState(true)
  const [niveau, setNiveau] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    async function loadPersonnage() {
      try {
        // get current user
        const { data: userData, error: userErr } = await supabase.auth.getUser()
        if (userErr) throw userErr
        const user = userData?.user || null

        if (!user) {
          setError('Utilisateur non connecté')
          setLoading(false)
          return
        }

        // try by user_id first, fallback by email
        let res = await supabase
          .from('personnages')
          .select('niveau_foyer')
          .eq('user_id', user.id)
          .limit(1)

        if (!res.data || res.data.length === 0) {
          // fallback: try by email if column exists
          res = await supabase
            .from('personnages')
            .select('niveau_foyer')
            .eq('email', user.email)
            .limit(1)
        }

        const row = res.data && res.data.length ? res.data[0] : null
        if (mounted) {
          setNiveau(row?.niveau_foyer ?? null)
          setLoading(false)
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || String(err))
          setLoading(false)
        }
      }
    }

    loadPersonnage()
    return () => { mounted = false }
  }, [])

  function conseilsFor(n) {
    if (n == null) return {
      koi: 'Niveau foyer inconnu — synchronise ton personnage.',
      svs: 'Niveau foyer inconnu — vérifie ton profil.',
      bear: 'Niveau foyer inconnu — vérifie ton profil.'
    }

    if (n <= 5) {
      return {
        koi: 'KOI: équipe légère, privilégie héros avec contrôle et dégâts soutenus. Évite compositions dépendantes de troupes haut niveau.',
        svs: 'SvS: joue défensif — évite les confrontations longues, cible petites récompenses et raids rapides.',
        bear: 'Bear Hunt: concentre-toi sur vitesse et survie ; envoie troupes rapides et quelques tanks bas niveau.'
      }
    }

    if (n <= 15) {
      return {
        koi: 'KOI: compositions mixtes — un tank, 1-2 healers et dégâts principaux. Optimise niveau de troupes principales.',
        svs: 'SvS: cycles d’assauts coordonnés ; profite des renforts d’alliance pour objectifs medium.',
        bear: 'Bear Hunt: équipe équilibrée, apporte dégâts soutenus et quelques boosts de vitesse.'
      }
    }

    if (n <= 30) {
      return {
        koi: 'KOI: compositions avancées — maximise synergies héros/troupes, focus DPS élevé et burst timing.',
        svs: 'SvS: stratégie agressive contrôlée — objectifs hauts, push avec support d’alliance.',
        bear: 'Bear Hunt: vise méga-runs avec troupes haut niveau et consommables pour clear rapide.'
      }
    }

    // 31+
    return {
      koi: 'KOI: niveau top — utilises compositions optimisées, coordonne buffs et débuffs pour maximiser rendement.',
      svs: 'SvS: joue pour le score — attaques planifiées et soutien constant d’alliance.',
      bear: 'Bear Hunt: clears rapides et ciblés, optimise consommables et héros pour bonus.'
    }
  }

  const conseils = conseilsFor(niveau)

  return (
    <section className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">📣 Conseils événements</h2>

      {loading ? (
        <p className="text-gray-400">Chargement des conseils...</p>
      ) : error ? (
        <p className="text-red-400">Erreur: {error}</p>
      ) : (
        <div className="grid gap-3">
          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">KOI — Niveau foyer: {niveau ?? '—'}</p>
            <p className="mt-2 text-sm text-gray-200">{conseils.koi}</p>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">SvS — Niveau foyer: {niveau ?? '—'}</p>
            <p className="mt-2 text-sm text-gray-200">{conseils.svs}</p>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">Bear Hunt — Niveau foyer: {niveau ?? '—'}</p>
            <p className="mt-2 text-sm text-gray-200">{conseils.bear}</p>
          </div>
        </div>
      )}
    </section>
  )
}
