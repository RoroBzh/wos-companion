-- Migration: add requested columns to the `personnages` table
-- Run this in Supabase SQL editor or via psql/supabase CLI

BEGIN;

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS niveau_foyer integer CHECK (niveau_foyer >= 1);

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS puissance bigint;

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS troupe_t integer CHECK (troupe_t >= 1 AND troupe_t <= 13);

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS hero_principal text;

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS generation_hero integer CHECK (generation_hero >= 1 AND generation_hero <= 16);

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS style_jeu text CHECK (style_jeu IN ('f2p','low_spender','spender'));

ALTER TABLE public.personnages
  ADD COLUMN IF NOT EXISTS serveur_age_jours integer;

COMMIT;
