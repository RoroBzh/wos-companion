# WOS Companion

Plateforme web pour les joueurs de **Whiteout Survival** — tableau de bord personnalisé selon votre profil (serveur, style de jeu, objectifs).

## Fonctionnalités

- **Onboarding** — configuration du profil joueur (serveur, dépenses, objectif)
- **Dashboard** — vue personnalisée avec :
  - Calendrier des événements à venir
  - Héros prioritaires selon votre profil
  - Codes cadeaux actifs
  - Conseils de dépenses adaptés
- **Authentification** — inscription et connexion via Supabase

## Stack technique

- [Next.js](https://nextjs.org) (App Router)
- [Supabase](https://supabase.com) — base de données et authentification
- [Tailwind CSS](https://tailwindcss.com) — styles

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Variables d'environnement

Créez un fichier `.env.local` à la racine :

```
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anon
```
