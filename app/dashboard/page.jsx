'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'
import CalendrierEvenements from './components/CalendrierEvenements'
import GuideEvenements from './components/GuideEvenements'

export default function Dashboard() {
  const router = useRouter()
  const [profil, setProfil] = useState(null)

  useEffect(() => {
    const data = localStorage.getItem('wos_profil')
    if (data) {
      setProfil(JSON.parse(data))
    } else {
      router.push('/onboarding')
    }
  }, [])

  if (!profil) return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-white">Chargement...</p>
    </main>
  )

  const spendLabel = { f2p: '🆓 F2P', low: '💸 Petit dépensier', mid: '💳 Régulier', whale: '🐋 Baleine' }
  const goalLabel = { heroes: '⚔️ Héros', bear: '🐻 Bear Hunt', sunfire: '🔥 Sunfire Castle', alliance: '👥 Alliance' }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-4xl mx-auto">

        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">
            Bonjour {profil.pseudo || 'Joueur'} 👋
          </h1>
          <p className="text-gray-400">
            Serveur {profil.server} · {spendLabel[profil.spend]} · {goalLabel[profil.goal]}
          </p>
        </div>

        {/* Grille de cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <CalendrierEvenements />
          <GuideEvenements />

          {/* Carte Héros */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-lg font-semibold mb-4">⚔️ Héros prioritaires</h2>
            <p className="text-gray-400 text-sm mb-4">Serveur {profil.server} · {profil.spend === 'f2p' ? 'F2P' : 'Payant'}</p>
            <div className="flex flex-col gap-3">
              {(profil.spend === 'f2p' ? [
                { nom: 'Natalia', role: 'Développement', priorite: '🔥 Indispensable' },
                { nom: 'Zinman', role: 'Combat', priorite: '⭐ Très utile' },
                { nom: 'Chief of Staff', role: 'Alliance', priorite: '✅ Recommandé' },
              ] : [
                { nom: 'Philly', role: 'Combat PvP', priorite: '🔥 Indispensable' },
                { nom: 'Natalia', role: 'Développement', priorite: '🔥 Indispensable' },
                { nom: 'Zinman', role: 'Combat', priorite: '⭐ Très utile' },
              ]).map(hero => (
                <div key={hero.nom} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{hero.nom}</p>
                    <p className="text-xs text-gray-400">{hero.role}</p>
                  </div>
                  <span className="text-xs">{hero.priorite}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Carte Codes */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-lg font-semibold mb-4">🎁 Codes cadeaux actifs</h2>
            <div className="flex flex-col gap-3">
              {[
                { code: 'SURVIVAL2026', desc: 'Ressources de base' },
                { code: 'ICEKING888', desc: 'Speed-Ups + Or' },
                { code: 'WOS888', desc: 'Pack débutant' },
              ].map(c => (
                <div key={c.code} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-sm font-mono font-bold text-blue-400">{c.code}</p>
                    <p className="text-xs text-gray-400">{c.desc}</p>
                  </div>
                  <button
                    onClick={() => navigator.clipboard.writeText(c.code)}
                    className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg transition"
                  >
                    Copier
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Carte Dépenses */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-lg font-semibold mb-4">💰 Optimiser tes dépenses</h2>
            <div className="flex flex-col gap-3">
              {profil.spend === 'f2p' ? (
                <>
                  <div className="bg-green-950 border border-green-800 rounded-xl p-3">
                    <p className="text-green-400 text-sm font-medium">✅ À faire</p>
                    <p className="text-sm mt-1">Complète les quêtes quotidiennes — c'est ta principale source de ressources.</p>
                  </div>
                  <div className="bg-blue-950 border border-blue-800 rounded-xl p-3">
                    <p className="text-blue-400 text-sm font-medium">💡 Conseil</p>
                    <p className="text-sm mt-1">Bear Hunt dans 2 jours — stocke tes Speed-Ups maintenant !</p>
                  </div>
                </>
              ) : profil.spend === 'whale' ? (
                <>
                  <div className="bg-purple-950 border border-purple-800 rounded-xl p-3">
                    <p className="text-purple-400 text-sm font-medium">🐋 Pack recommandé</p>
                    <p className="text-sm mt-1">Attends le pack Festival of Ice dans 8 jours — meilleur rapport qualité/prix.</p>
                  </div>
                  <div className="bg-red-950 border border-red-800 rounded-xl p-3">
                    <p className="text-red-400 text-sm font-medium">⚠️ Évite</p>
                    <p className="text-sm mt-1">N'achète pas les packs quotidiens avant le State of Power.</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-yellow-950 border border-yellow-800 rounded-xl p-3">
                    <p className="text-yellow-400 text-sm font-medium">⭐ Meilleur achat</p>
                    <p className="text-sm mt-1">Le Pass de Croissance — meilleur investissement pour ton budget.</p>
                  </div>
                  <div className="bg-blue-950 border border-blue-800 rounded-xl p-3">
                    <p className="text-blue-400 text-sm font-medium">💡 Conseil</p>
                    <p className="text-sm mt-1">Garde tes gemmes pour le prochain événement héros.</p>
                  </div>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Boutons actions */}
        <div className="mt-8 flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-center">
          <button
            onClick={() => { localStorage.removeItem('wos_profil'); router.push('/onboarding') }}
            className="text-gray-500 hover:text-gray-300 text-sm transition"
          >
            Changer de profil
          </button>
          <span className="hidden text-gray-700 sm:inline">•</span>
          <button
            onClick={async () => {
              await supabase.auth.signOut()
              router.push('/auth/login')
            }}
            className="text-gray-500 hover:text-red-400 text-sm transition"
          >
            Se déconnecter
          </button>
        </div>

      </div>
    </main>
  )
}