'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Onboarding() {
  const router = useRouter()
  const [etape, setEtape] = useState(1)
  const [profil, setProfil] = useState({
    server: '',
    spend: '',
    goal: '',
    pseudo: ''
  })

  function suivant() {
    setEtape(current => Math.min(current + 1, 4))
  }

  function retour() {
    setEtape(current => Math.max(current - 1, 1))
  }

  function terminer() {
    localStorage.setItem('wos_profil', JSON.stringify(profil))
    router.push('/dashboard')
  }

  const handleSubmit = event => {
    event.preventDefault()
    if (etape < 4) {
      // Basic validation per step before advancing
      if ((etape === 1 && !profil.server) || (etape === 2 && !profil.spend) || (etape === 3 && !profil.goal)) return
      suivant()
    } else {
      if (!profil.pseudo) return
      terminer()
    }
  }

  const canContinue =
    (etape === 1 && profil.server) ||
    (etape === 2 && profil.spend) ||
    (etape === 3 && profil.goal)

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md shadow-xl shadow-black/30">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map(n => (
            <div
              key={n}
              className={`flex-1 h-1 rounded-full ${n <= etape ? 'bg-blue-500' : 'bg-gray-700'}`}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="w-full">
          {etape === 1 && (
            <div>
            <p className="text-gray-400 text-sm mb-1">Étape 1 sur 4</p>
            <h2 className="text-xl font-semibold mb-2">Quel est ton numéro de serveur ?</h2>
            <p className="text-gray-400 text-sm mb-6">Tu le trouves en bas à gauche de l'écran d'accueil du jeu.</p>
            <input
              type="number"
              placeholder="ex : 3045"
              value={profil.server}
              onChange={e => setProfil({...profil, server: e.target.value})}
              className="w-full bg-gray-800 text-white text-center text-2xl font-bold p-4 rounded-xl border border-gray-700 focus:border-blue-500 outline-none mb-6"
            />
                <button
                  type="button"
                  onClick={suivant}
                  disabled={!profil.server}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
                >
                  Continuer →
                </button>
          </div>
          )}

          {etape === 2 && (
            <div>
            <p className="text-gray-400 text-sm mb-1">Étape 2 sur 4</p>
            <h2 className="text-xl font-semibold mb-2">Tu dépenses de l'argent dans le jeu ?</h2>
            <p className="text-gray-400 text-sm mb-6">Ça personnalise tes conseils de dépenses.</p>
            <div className="grid gap-3 mb-6">
              {['Oui', 'Non'].map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setProfil({...profil, spend: option.toLowerCase()})}
                  className={`w-full rounded-xl border px-4 py-3 text-left transition ${profil.spend === option.toLowerCase() ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-gray-800 hover:border-blue-500'}`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
                <button
                  type="button"
                  onClick={retour}
                  className="flex-1 border border-gray-700 bg-gray-800 hover:border-blue-500 py-3 rounded-xl transition"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={suivant}
                  disabled={!profil.spend}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
                >
                  Continuer →
                </button>
              </div>
            </div>
          )}

          {etape === 3 && (
            <div>
            <p className="text-gray-400 text-sm mb-1">Étape 3 sur 4</p>
            <h2 className="text-xl font-semibold mb-2">Quel est ton objectif principal ?</h2>
            <p className="text-gray-400 text-sm mb-6">Choisis ce qui te motive le plus.</p>
            <div className="space-y-3 mb-6">
              {[
                { value: 'economiser', label: 'Économiser davantage' },
                { value: 'progression', label: 'Progresser plus vite' },
                { value: 'bonus', label: 'Obtenir des bonus' }
              ].map(choice => (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => setProfil({...profil, goal: choice.value})}
                  className={`w-full rounded-xl border px-4 py-4 text-left transition ${profil.goal === choice.value ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-gray-800 hover:border-blue-500'}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
                <button
                  type="button"
                  onClick={retour}
                  className="flex-1 border border-gray-700 bg-gray-800 hover:border-blue-500 py-3 rounded-xl transition"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={suivant}
                  disabled={!profil.goal}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
                >
                  Continuer →
                </button>
              </div>
            </div>
          )}

          {etape === 4 && (
            <div>
            <p className="text-gray-400 text-sm mb-1">Étape 4 sur 4</p>
            <h2 className="text-xl font-semibold mb-2">Comment veux-tu qu'on t'appelle ?</h2>
            <p className="text-gray-400 text-sm mb-6">Ton pseudo sera affiché uniquement localement.</p>
            <input
              type="text"
              placeholder="Ton pseudo"
              value={profil.pseudo}
              onChange={e => setProfil({...profil, pseudo: e.target.value})}
              className="w-full bg-gray-800 text-white text-center text-2xl font-bold p-4 rounded-xl border border-gray-700 focus:border-blue-500 outline-none mb-6"
            />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={retour}
                  className="flex-1 border border-gray-700 bg-gray-800 hover:border-blue-500 py-3 rounded-xl transition"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  disabled={!profil.pseudo}
                  className="flex-1 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
                >
                  Terminer
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </main>
  )
}
