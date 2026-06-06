'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '../../../lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [etape, setEtape] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({
    email: '',
    password: '',
    pseudo: '',
    pays: '',
    niveau_vip: '',
    alliance: '',
    style_jeu: '',
    anciennete: ''
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError('')
    setMessage('')
  }

  const handleNext = () => {
    if (!form.email || !form.password || !form.pseudo) {
      setError('Merci de compléter ton compte avant de continuer.')
      return
    }
    setError('')
    setEtape(2)
  }

  const handleBack = () => {
    setError('')
    setEtape(1)
  }

  const handleSubmit = async event => {
    event.preventDefault()
    if (etape === 1) {
      handleNext()
      return
    }

    const { email, password, pseudo, pays, niveau_vip, alliance, style_jeu, anciennete } = form

    if (!email || !password || !pseudo || !pays || !niveau_vip || !alliance || !style_jeu || !anciennete) {
      setError('Merci de remplir tous les champs.')
      return
    }

    setLoading(true)
    const { error: signUpError } = await supabase.auth.signUp(
      { email, password },
      {
        data: {
          pseudo,
          pays,
          niveau_vip,
          alliance,
          style_jeu,
          anciennete
        }
      }
    )
    setLoading(false)

    if (signUpError) {
      setError(signUpError.message)
      return
    }

    setMessage("Inscription réussie ! Vérifie ton email pour confirmer ton compte.")
    setForm({ email: '', password: '', pseudo: '', pays: '', niveau_vip: '', alliance: '', style_jeu: '', anciennete: '' })
    setTimeout(() => router.push('/auth/login'), 1800)
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.14),transparent_25%),radial-gradient(circle_at_20%_30%,_rgba(139,92,246,0.16),transparent_16%),linear-gradient(180deg,#020617_0%,#020617_55%,#050b19_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(24)].map((_, index) => (
          <span key={index} className={`snowflake snowflake-${index + 1}`} />
        ))}
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/90 p-8 shadow-[0_45px_120px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_25%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),transparent_22%),radial-gradient(circle_at_70%_75%,_rgba(56,189,248,0.08),transparent_20%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle,_rgba(34,211,238,0.18),transparent_45%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(248,113,113,0.12),transparent_60%)] opacity-90" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200 ring-1 ring-cyan-300/20">Whiteout Survival</span>
              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">Aventure glacée<br />et stratégie ciblée</h1>
              <p className="max-w-xl text-sm leading-7 text-gray-300">Entrez vos informations pour obtenir un guide personnalisé adapté à votre style de jeu et à votre progression dans l&apos;univers Whiteout.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-[0_20px_80px_rgba(59,130,246,0.2)]">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Aurora</p>
                <p className="mt-3 text-sm text-gray-300">Un ciel polaire en mouvement pour inspirer ta route.</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-[0_20px_80px_rgba(168,85,247,0.18)]">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-200">Campfire</p>
                <p className="mt-3 text-sm text-gray-300">Chaleur et guidance au cœur du blizzard.</p>
              </div>
            </div>

            <div className="relative mt-10 h-72 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-t from-slate-950 via-slate-900 to-transparent">
              <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="absolute right-0 top-16 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(255,255,255,0.18),transparent_60%)]" />
              <div className="relative flex h-full items-end justify-center px-8 pb-8">
                <div className="relative w-full max-w-[260px]">
                  <div className="absolute left-5 top-2 h-16 w-16 rounded-[36px] bg-cyan-400/10 shadow-[0_0_80px_rgba(56,189,248,0.3)]" />
                  <div className="absolute right-8 top-12 h-24 w-20 rounded-[36px] bg-violet-500/10 shadow-[0_0_90px_rgba(168,85,247,0.3)]" />
                  <div className="absolute bottom-20 left-10 h-28 w-10 rounded-[32px] bg-white/10 rotate-12" />
                  <div className="absolute bottom-10 right-14 h-20 w-16 rounded-[36px] bg-white/10 rotate-[-8deg]" />
                  <div className="absolute inset-x-10 bottom-0 h-24 rounded-t-[80px] bg-gradient-to-t from-orange-500 via-orange-400 to-transparent opacity-90 blur-xl" />
                  <div className="relative flex items-end justify-center">
                    <div className="h-24 w-24 rounded-[34px] bg-slate-950/70 border border-white/10 shadow-[0_0_60px_rgba(59,130,246,0.2)]" />
                  </div>
                </div>
              </div>
              <div className="absolute -right-16 top-6 h-24 w-24 rounded-[30px] bg-white/10 shadow-[0_0_80px_rgba(59,130,246,0.18)] rotate-45" />
              <div className="absolute left-8 top-24 h-20 w-20 rounded-[34px] bg-cyan-300/10 blur-xl" />
              <div className="absolute left-20 top-14 h-12 w-12 rounded-full bg-violet-300/20 blur-2xl" />
            </div>
          </div>
        </section>

        <section className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-[0_45px_120px_rgba(15,23,42,0.45)] backdrop-blur-xl">
          <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10 opacity-70 blur-xl" />
          <div className="absolute inset-x-6 top-6 h-1 rounded-full bg-gradient-to-r from-cyan-400/30 via-transparent to-violet-400/30" />
          <div className="absolute right-6 top-6 h-4 w-4 rounded-full bg-cyan-400/30 blur-2xl" />
          <div className="absolute left-8 bottom-10 h-5 w-5 rounded-full bg-violet-400/20 blur-2xl" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200 ring-1 ring-cyan-500/20">Inscription premium</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Crée ton profil de joueur</h2>
            <p className="mt-3 max-w-md text-gray-300">Rejoins le monde Whiteout avec un compte sécurisé et un profil adapté à ton style de jeu.</p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex-1 overflow-hidden rounded-full bg-white/10">
                <div className={`h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500 ${etape === 1 ? 'w-1/2' : 'w-full'}`} />
              </div>
              <span className="text-sm uppercase tracking-[0.24em] text-gray-400">Step {etape}/2</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="relative mt-8 grid gap-4">
            <div className="absolute -right-6 top-14 h-20 w-20 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute left-10 bottom-10 h-16 w-16 rounded-full bg-violet-500/10 blur-3xl" />

            {etape === 1 ? (
              <>
                <div className="grid gap-3">
                  <label className="text-sm text-gray-300">📧 Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="grid gap-3">
                  <label className="text-sm text-gray-300">🔒 Mot de passe</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => handleChange('password', e.target.value)}
                      className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 pr-12 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-300 transition"
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>
                <div className="grid gap-3">
                  <label className="text-sm text-gray-300">🧑‍🎤 Pseudo</label>
                  <input
                    type="text"
                    value={form.pseudo}
                    onChange={e => handleChange('pseudo', e.target.value)}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button
                  type="button"
                  onClick={handleNext}
                  className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-6 py-4 text-base font-semibold text-white shadow-[0_20px_80px_rgba(56,189,248,0.25)] transition hover:brightness-110"
                >
                  <span className="relative z-10">Suivant →</span>
                </button>
              </>
            ) : (
              <>
                <div className="grid gap-3 md:grid-cols-2 md:grid-flow-col">
                  <div className="grid gap-3">
                    <label className="text-sm text-gray-300">🌍 Pays</label>
                    <input
                      type="text"
                      value={form.pays}
                      onChange={e => handleChange('pays', e.target.value)}
                      className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                  <div className="grid gap-3">
                    <label className="text-sm text-gray-300">💎 Niveau VIP</label>
                    <input
                      type="text"
                      value={form.niveau_vip}
                      onChange={e => handleChange('niveau_vip', e.target.value)}
                      className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2 md:grid-flow-col">
                  <div className="grid gap-3">
                    <label className="text-sm text-gray-300">👥 Alliance</label>
                    <input
                      type="text"
                      value={form.alliance}
                      onChange={e => handleChange('alliance', e.target.value)}
                      className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                  <div className="grid gap-3">
                    <label className="text-sm text-gray-300">🎮 Style de jeu</label>
                    <input
                      type="text"
                      value={form.style_jeu}
                      onChange={e => handleChange('style_jeu', e.target.value)}
                      className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
                <div className="grid gap-3">
                  <label className="text-sm text-gray-300">⏳ Ancienneté (jours)</label>
                  <input
                    type="number"
                    value={form.anciennete}
                    onChange={e => handleChange('anciennete', e.target.value)}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                {message && <p className="text-sm text-green-400">{message}</p>}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-400"
                  >
                    ← Retour
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-6 py-4 text-base font-semibold text-white shadow-[0_20px_80px_rgba(168,85,247,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="relative z-10">{loading ? "Enregistrement..." : "S'inscrire"}</span>
                  </button>
                </div>
              </>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            Déjà membre ? <Link href="/auth/login" className="text-cyan-300 hover:text-cyan-200">Connecte-toi</Link>
          </p>
        </section>
      </div>

      <style jsx>{`
        .snowflake {
          position: absolute;
          top: -6rem;
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          background: rgba(255,255,255,0.9);
          opacity: 0.75;
          filter: blur(1px);
          animation: fall 16s linear infinite;
        }

        .snowflake:nth-child(1)  { left: 3%;  animation-duration: 15s; animation-delay: -3s; width: 0.45rem; opacity: 0.5; }
        .snowflake:nth-child(2)  { left: 11%; animation-duration: 18s; animation-delay: -6s; width: 0.55rem; opacity: 0.65; }
        .snowflake:nth-child(3)  { left: 19%; animation-duration: 20s; animation-delay: -4s; width: 0.4rem; opacity: 0.45; }
        .snowflake:nth-child(4)  { left: 25%; animation-duration: 17s; animation-delay: -7s; width: 0.6rem; opacity: 0.55; }
        .snowflake:nth-child(5)  { left: 32%; animation-duration: 14s; animation-delay: -2s; width: 0.5rem; opacity: 0.6; }
        .snowflake:nth-child(6)  { left: 38%; animation-duration: 19s; animation-delay: -9s; width: 0.48rem; opacity: 0.55; }
        .snowflake:nth-child(7)  { left: 44%; animation-duration: 16s; animation-delay: -5s; width: 0.52rem; opacity: 0.65; }
        .snowflake:nth-child(8)  { left: 51%; animation-duration: 21s; animation-delay: -8s; width: 0.42rem; opacity: 0.5; }
        .snowflake:nth-child(9)  { left: 58%; animation-duration: 18s; animation-delay: -10s; width: 0.56rem; opacity: 0.6; }
        .snowflake:nth-child(10) { left: 64%; animation-duration: 15s; animation-delay: -1s; width: 0.48rem; opacity: 0.55; }
        .snowflake:nth-child(11) { left: 69%; animation-duration: 20s; animation-delay: -6s; width: 0.43rem; opacity: 0.5; }
        .snowflake:nth-child(12) { left: 73%; animation-duration: 17s; animation-delay: -12s; width: 0.52rem; opacity: 0.6; }
        .snowflake:nth-child(13) { left: 78%; animation-duration: 16s; animation-delay: -4s; width: 0.49rem; opacity: 0.55; }
        .snowflake:nth-child(14) { left: 82%; animation-duration: 19s; animation-delay: -7s; width: 0.57rem; opacity: 0.65; }
        .snowflake:nth-child(15) { left: 87%; animation-duration: 18s; animation-delay: -11s; width: 0.44rem; opacity: 0.5; }
        .snowflake:nth-child(16) { left: 90%; animation-duration: 15s; animation-delay: -3s; width: 0.51rem; opacity: 0.6; }
        .snowflake:nth-child(17) { left: 7%;  animation-duration: 22s; animation-delay: -10s; width: 0.38rem; opacity: 0.45; }
        .snowflake:nth-child(18) { left: 14%; animation-duration: 17s; animation-delay: -2s; width: 0.46rem; opacity: 0.55; }
        .snowflake:nth-child(19) { left: 22%; animation-duration: 21s; animation-delay: -8s; width: 0.58rem; opacity: 0.6; }
        .snowflake:nth-child(20) { left: 29%; animation-duration: 20s; animation-delay: -5s; width: 0.5rem; opacity: 0.55; }
        .snowflake:nth-child(21) { left: 35%; animation-duration: 18s; animation-delay: -11s; width: 0.47rem; opacity: 0.5; }
        .snowflake:nth-child(22) { left: 60%; animation-duration: 19s; animation-delay: -9s; width: 0.53rem; opacity: 0.6; }
        .snowflake:nth-child(23) { left: 66%; animation-duration: 22s; animation-delay: -12s; width: 0.42rem; opacity: 0.48; }
        .snowflake:nth-child(24) { left: 95%; animation-duration: 16s; animation-delay: -4s; width: 0.5rem; opacity: 0.55; }

        @keyframes fall {
          0% { transform: translateY(-8vh) translateX(0) rotate(0deg); }
          100% { transform: translateY(110vh) translateX(24px) rotate(360deg); }
        }
      `}</style>
    </main>
  )
}
