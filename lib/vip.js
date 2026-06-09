/* ===========================================================
   WOS Companion — Système VIP : données + helpers purs
   Portage de vip-data.js (handoff design) vers un module ES.
   L'état persiste dans localStorage sous la clé "wos_vip".
   =========================================================== */

export const VIP_KEY = 'wos_vip'

/* ---- Paliers : points VIP cumulés (16 niveaux, 0 → 15) ---- */
export const LEVELS = [
  { lvl: 0, req: 0, title: 'Survivant', color: '#9a96bf' },
  { lvl: 1, req: 100, title: 'Éclaireur', color: '#9fd8e8' },
  { lvl: 2, req: 350, title: 'Vétéran du Gel', color: '#7ee0c6' },
  { lvl: 3, req: 900, title: 'Sentinelle', color: '#67e8f9' },
  { lvl: 4, req: 2000, title: 'Lame de Givre', color: '#67e8f9' },
  { lvl: 5, req: 4200, title: 'Gardien Polaire', color: '#8fb8ff' },
  { lvl: 6, req: 8000, title: 'Chevalier Glacé', color: '#9b8cff' },
  { lvl: 7, req: 15000, title: 'Maître du Blizzard', color: '#9b8cff' },
  { lvl: 8, req: 28000, title: 'Seigneur Hivernal', color: '#b59bff' },
  { lvl: 9, req: 50000, title: 'Archonte du Froid', color: '#c8a4ff' },
  { lvl: 10, req: 88000, title: 'Élu des Aurores', color: '#ffd27a' },
  { lvl: 11, req: 150000, title: 'Champion Éternel', color: '#ffd27a' },
  { lvl: 12, req: 250000, title: 'Souverain de Glace', color: '#ffc55c' },
  { lvl: 13, req: 420000, title: 'Empereur du Nord', color: '#ffb27a' },
  { lvl: 14, req: 700000, title: 'Légende Vivante', color: '#ff9bc4' },
  { lvl: 15, req: 1200000, title: 'Divinité du Givre', color: '#ff85d0' },
]

/* ---- Récompenses débloquées par niveau ---- */
export const REWARDS = {
  1: [
    { type: 'frame', key: 'givre', label: 'Cadre Givre' },
    { type: 'perk', key: 'gems1', label: '+5% gemmes quotidiennes' },
  ],
  2: [
    { type: 'banner', key: 'givre', label: 'Bannière Givre animée' },
    { type: 'chat', key: 'frost', label: 'Fond de tchat Givre' },
  ],
  3: [
    { type: 'frame', key: 'aurore', label: 'Cadre Aurore' },
    { type: 'perk', key: 'march1', label: '+1 file de récolte' },
  ],
  4: [
    { type: 'banner', key: 'blizzard', label: 'Bannière Blizzard' },
    { type: 'perk', key: 'shop5', label: '-5% en boutique' },
  ],
  5: [
    { type: 'chat', key: 'aurora', label: 'Fond de tchat Aurore' },
    { type: 'perk', key: 'name_cyan', label: 'Pseudo cyan' },
  ],
  6: [
    { type: 'frame', key: 'royal', label: 'Cadre Royal' },
    { type: 'banner', key: 'nebuleuse', label: 'Bannière Nébuleuse' },
  ],
  7: [
    { type: 'chat', key: 'nebula', label: 'Fond de tchat Nébuleuse' },
    { type: 'perk', key: 'gems2', label: '+10% gemmes quotidiennes' },
  ],
  8: [
    { type: 'banner', key: 'prisme', label: 'Bannière Prisme' },
    { type: 'perk', key: 'march2', label: '+1 file de marche' },
  ],
  9: [
    { type: 'frame', key: 'prisme', label: 'Cadre Prisme' },
    { type: 'chat', key: 'prism', label: 'Fond de tchat Prisme' },
  ],
  10: [
    { type: 'banner', key: 'royal', label: 'Bannière Royale dorée' },
    { type: 'perk', key: 'name_gold', label: 'Pseudo doré' },
  ],
  11: [
    { type: 'chat', key: 'royal', label: 'Fond de tchat Royal' },
    { type: 'perk', key: 'shop10', label: '-10% en boutique' },
  ],
  12: [
    { type: 'banner', key: 'braise', label: 'Bannière Braise glaciale' },
    { type: 'perk', key: 'gems3', label: '+15% gemmes quotidiennes' },
  ],
  13: [
    { type: 'frame', key: 'eternal', label: 'Cadre Éternel' },
    { type: 'chat', key: 'ember', label: 'Fond de tchat Braise' },
  ],
  14: [
    { type: 'banner', key: 'diamant', label: 'Bannière Diamant' },
    { type: 'perk', key: 'name_rose', label: 'Pseudo rose légendaire' },
  ],
  15: [
    { type: 'frame', key: 'divine', label: 'Cadre Divin animé' },
    { type: 'chat', key: 'divine', label: 'Fond de tchat Divin' },
    { type: 'perk', key: 'vipmax', label: 'Statut Divinité — tous bonus max' },
  ],
}

/* ---- Catalogue de bannières (classe de style dans vip-banners.css) ---- */
export const BANNERS = [
  { id: 'aurore', name: 'Aurore', cls: 'wb-aurore', minVip: 0, free: true },
  { id: 'couchant', name: 'Couchant Rosé', cls: 'wb-couchant', minVip: 1 },
  { id: 'givre', name: 'Givre', cls: 'wb-givre', minVip: 2 },
  { id: 'ocean', name: 'Océan', cls: 'wb-ocean', minVip: 3 },
  { id: 'blizzard', name: 'Blizzard', cls: 'wb-blizzard', minVip: 4 },
  { id: 'sakura', name: 'Sakura', cls: 'wb-sakura', minVip: 5 },
  { id: 'nebuleuse', name: 'Nébuleuse', cls: 'wb-nebuleuse', minVip: 6 },
  { id: 'cosmos', name: 'Cosmos', cls: 'wb-cosmos', minVip: 7 },
  { id: 'prisme', name: 'Prisme', cls: 'wb-prisme', minVip: 8 },
  { id: 'lucioles', name: 'Lucioles Rose', cls: 'wb-lucioles', minVip: 9 },
  { id: 'royal', name: 'Royale dorée', cls: 'wb-royal', minVip: 10 },
  { id: 'miel', name: 'Miel Doré', cls: 'wb-miel', minVip: 11 },
  { id: 'braise', name: 'Braise glaciale', cls: 'wb-braise', minVip: 12 },
  { id: 'glitch', name: 'Glitch Néon', cls: 'wb-glitch', minVip: 13 },
  { id: 'diamant', name: 'Diamant', cls: 'wb-diamant', minVip: 14 },
  { id: 'crepuscule', name: 'Crépuscule', cls: 'wb-crepuscule', minVip: 15 },
]

/* ---- Fonds de tchat (valeur CSS background) ---- */
export const CHAT_BGS = [
  { id: 'default', name: 'Standard', minVip: 0, css: 'linear-gradient(160deg,#241a4d,#15233f)' },
  { id: 'frost', name: 'Givre', minVip: 2, css: 'radial-gradient(120% 100% at 0% 0%, #1d4a6b, #13243f)' },
  { id: 'aurora', name: 'Aurore', minVip: 5, css: 'linear-gradient(160deg,#2a2152,#16314a)' },
  { id: 'nebula', name: 'Nébuleuse', minVip: 7, css: 'radial-gradient(130% 120% at 30% 10%, #3a2a78, #1a1542)' },
  { id: 'prism', name: 'Prisme', minVip: 9, css: 'linear-gradient(135deg,#3a2f70,#27416a,#2a5a6e)' },
  { id: 'royal', name: 'Royal', minVip: 11, css: 'linear-gradient(160deg,#4a2f12,#2a1a3a)' },
  { id: 'ember', name: 'Braise', minVip: 13, css: 'linear-gradient(0deg,#0c2740,#1d1f4a)' },
  { id: 'divine', name: 'Divin', minVip: 15, css: 'linear-gradient(135deg,#3a2a78,#7a4a18,#2a6f96)' },
]

/* ---- Emblèmes (ids des symboles SVG dans <Emblems/>) ---- */
export const EMBLEMS = [
  { id: 'flocon', name: 'Flocon' },
  { id: 'bouclier', name: 'Bouclier' },
  { id: 'arc', name: 'Arc' },
  { id: 'aigle', name: 'Aigle' },
  { id: 'manette', name: 'Manette' },
  { id: 'couronne', name: 'Couronne' },
  { id: 'flamme', name: 'Flamme' },
  { id: 'patte', name: 'Patte' },
  { id: 'epee', name: 'Épée' },
  { id: 'etoile', name: 'Étoile' },
]

/* ---- Boutique : décorations exclusives à durée limitée ---- */
export const SHOP = [
  { id: 's_glacial', name: 'Pack Trône Glacial', kind: 'Bannière + Cadre', price: '1 290', currency: '💎', endsInH: 46, banner: 'wb-givre', tag: 'NOUVEAU' },
  { id: 's_eclipse', name: 'Éclipse Polaire', kind: 'Bannière animée', price: '890', currency: '💎', endsInH: 22, banner: 'wb-nebuleuse', tag: '-20%' },
  { id: 's_solstice', name: 'Solstice Doré', kind: 'Fond de tchat', price: '650', currency: '💎', endsInH: 70, banner: 'wb-royal', tag: 'LIMITÉ' },
  { id: 's_prisme', name: 'Prisme Mythique', kind: 'Pack complet', price: '1 990', currency: '💎', endsInH: 10, banner: 'wb-prisme', tag: 'DERNIÈRES H' },
]

/* ---- Polices de pseudo (débloquées à VIP 10) ---- */
export const NAME_FONTS = [
  { id: 'fredoka', name: 'Fredoka', css: 'var(--font-display), sans-serif' },
  { id: 'orbitron', name: 'Orbitron', css: 'var(--font-orbitron), sans-serif' },
  { id: 'cinzel', name: 'Cinzel', css: 'var(--font-cinzel), serif' },
  { id: 'audiowide', name: 'Audiowide', css: 'var(--font-audiowide), sans-serif' },
  { id: 'pacifico', name: 'Pacifico', css: 'var(--font-pacifico), cursive' },
  { id: 'monoton', name: 'Monoton', css: 'var(--font-monoton), cursive' },
]

/* ---- Paires de couleurs pour la bannière gratuite ---- */
export const COLOR_PAIRS = [
  ['#7c6cf0', '#67e8f9'],
  ['#67e8f9', '#7ee0c6'],
  ['#ff9bc4', '#9b8cff'],
  ['#ffd27a', '#ff9bc4'],
  ['#5bb8e6', '#2a4a7a'],
  ['#7ee0c6', '#3a8f7a'],
  ['#b9a7ff', '#5f7fd6'],
  ['#1d2347', '#3a2a78'],
]

export const FRAME_MIN_VIP = { none: 0, givre: 1, aurore: 3, royal: 6, prisme: 9, eternal: 13, divine: 15 }

export const DEFAULT_STATE = {
  points: 15200, // démo : ~VIP 7
  banner: 'aurore',
  emblem: 'flocon',
  bcolors: ['#7c6cf0', '#67e8f9'],
  frame: 'none',
  chat: 'default',
  nameFont: 'fredoka',
  shopStart: 0, // fixé au chargement réel
}

/* ===================== Helpers purs ===================== */
export function fmt(n) {
  return Number(n).toLocaleString('fr-FR')
}

export function levelFromPoints(p) {
  let lv = LEVELS[0]
  for (const L of LEVELS) {
    if (p >= L.req) lv = L
    else break
  }
  return lv
}

export function levelNum(points) {
  return levelFromPoints(points).lvl
}

export function nextLevelOf(lvl) {
  return LEVELS[Math.min(lvl + 1, LEVELS.length - 1)]
}

export function isMax(points) {
  return levelNum(points) >= LEVELS.length - 1
}

export function progressToNext(points) {
  const cur = levelFromPoints(points)
  const nxt = nextLevelOf(cur.lvl)
  if (isMax(points)) return { pct: 100, have: points, need: cur.req, span: 0, toNext: 0 }
  const span = nxt.req - cur.req
  const have = points - cur.req
  return {
    pct: Math.max(0, Math.min(100, (have / span) * 100)),
    have,
    need: span,
    toNext: nxt.req - points,
  }
}

export function bannerUnlocked(id, points) {
  const b = BANNERS.find((x) => x.id === id)
  return !b || b.free || levelNum(points) >= b.minVip
}
export function chatUnlocked(id, points) {
  const c = CHAT_BGS.find((x) => x.id === id)
  return !c || levelNum(points) >= c.minVip
}
export function frameUnlocked(id, points) {
  const m = FRAME_MIN_VIP[id]
  return m === undefined || levelNum(points) >= m
}

export function nameColor(points) {
  const n = levelNum(points)
  if (n >= 14) return '#ff9bc4'
  if (n >= 10) return '#ffd27a'
  if (n >= 5) return '#67e8f9'
  return null
}
export function nameGradient(points) {
  const n = levelNum(points)
  if (n >= 14) return 'linear-gradient(95deg,#ffd6ec,#ff9bc4,#c8a4ff)'
  if (n >= 10) return 'linear-gradient(95deg,#fff1c4,#ffd27a,#ffb15c)'
  return null
}
export function fontUnlocked(points) {
  return levelNum(points) >= 10
}
export function fontCss(id) {
  const f = NAME_FONTS.find((x) => x.id === id)
  return f ? f.css : NAME_FONTS[0].css
}
