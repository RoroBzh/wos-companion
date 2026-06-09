'use client'

export default function TipCard() {
  return (
    <div className="card tip-card reveal">
      <div>
        <span className="badge">💡 Conseil du jour</span>
        <h3>Monte ton four au niveau 22 avant le Crucible</h3>
        <p>
          Ton ratio de ressources est prêt. Cet upgrade débloque le 5ᵉ emplacement de héros pour la
          conquête.
        </p>
      </div>
      <button className="btn" type="button">
        Voir le plan
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ph-tip" src="/assets/tip-crystal.png" alt="" aria-hidden="true" />
    </div>
  )
}
