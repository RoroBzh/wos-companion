import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-3">
        WOS Companion
      </h1>
      <p className="text-gray-400 text-lg mb-8">
        La plateforme pour tous les joueurs Whiteout Survival
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/onboarding" className="block cursor-pointer pointer-events-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-xl transition text-center">
          Commencer
        </Link>
        <Link href="/auth/register" className="block cursor-pointer pointer-events-auto bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-8 py-3 rounded-xl transition text-center">
          Inscris-toi
        </Link>
      </div>
    </main>
  )
}