// Rangos y sus XP necesarios
const RANKS = [
  { name: 'Arrullao', minXp: 0 },
  { name: 'Caleño en Formación', minXp: 200 },
  { name: 'Melómano', minXp: 500 },
  { name: 'Rey del Bulevar', minXp: 1000 },
  { name: 'Dueño del Sabor', minXp: 2000 },
];

/**
 * Calcula el rango actual según el XP total.
 */
export function getCurrentRank(xp) {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  return current;
}

/**
 * Retorna el progreso entre el rango actual y el siguiente (0-100).
 */
export function getProgressToNextRank(xp) {
  const current = getCurrentRank(xp);
  const currentIdx = RANKS.findIndex(r => r.name === current.name);
  if (currentIdx === RANKS.length - 1) return 100; // máximo
  const nextMin = RANKS[currentIdx + 1].minXp;
  const currentMin = current.minXp;
  const progress = ((xp - currentMin) / (nextMin - currentMin)) * 100;
  return Math.min(100, Math.floor(progress));
}

/**
 * Asigna los XP según el tipo de reto.
 */
export function getXpForChallengeType(type) {
  const xpMap = {
    'Salsa-Quest': 50,
    'Gastro-Quest': 30,
    'Audio-Quest': 40,
    'default': 20,
  };
  return xpMap[type] || xpMap['default'];
}