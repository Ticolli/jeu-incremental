import { UnitType, UnitRarity } from '../types/enums'
import { IAdventurerStats, IMilitaryStats, ICitizenStats, IEnemyStats } from '../types/interfaces'

export function calculateTierCost(tier: number): number {
  // Coût de base pour le tier 1
  const baseCost = 100
  // Coût multiplicateur pour les tiers suivants
  const multiplier = 2
  // Calcul du coût pour le tier spécifié
  return baseCost * Math.pow(multiplier+1, tier - 1)
}

export function calculateUnitStats(level: number, rarity: UnitRarity, typeUnit: UnitType): IAdventurerStats | IMilitaryStats | ICitizenStats | IEnemyStats {
  // Coefficients de base pour les stats en fonction de la rareté
  const rarityCoefficients: { [key: string]: number } = {
    F: 0.5,
    E: 0.75,
    D: 1,
    C: 1.25,
    B: 1.5,
    A: 1.75,
    S: 3,
    SS: 3.5,
    SSS: 4,
  } as const

    // Coefficients de base pour les stats en fonction du type d'unité pour l'instant tout est à 1 c'est pour anticiper pour plus tard pour ajuster selon les besoin si jamais je manque d'équilibrage
  const typeCoefficients: { [key in UnitType]: number } = {
    WARRIOR: 1,
    MAGE: 1,
    ROGUE: 1,
    TANK: 1,
    PRIEST: 1,
    ARCHER: 1,
    KNIGHT_ORDER: 1,
    MAGE_ORDER: 1,
    COMBAT_PRIEST: 1,
    ARCHER_UNIT: 1,
    COMMANDER: 1,
    LEADER: 1,
    FARMER: 1,
    BLACKSMITH: 1,
    ARTIST: 1,
    INNKEEPER: 1,
    APOTHECARY: 1,
  }

const rarityCoefficient = rarityCoefficients[rarity]
const typeCoefficient = typeCoefficients[typeUnit]
// Stat de base calculée à partir du niveau, de la rareté et du type d'unité
const baseStat = level * rarityCoefficient * typeCoefficient
// Calcul des stats de base en fonction du niveau, de la rareté et du type d'unité
// Détermine la faction selon le type d'unité
const adventurerTypes = [UnitType.WARRIOR, UnitType.MAGE, UnitType.ROGUE, UnitType.TANK, UnitType.PRIEST]
const militaryTypes = [UnitType.KNIGHT_ORDER, UnitType.MAGE_ORDER, UnitType.COMBAT_PRIEST, UnitType.ARCHER_UNIT]
const citizenTypes = [UnitType.FARMER, UnitType.BLACKSMITH, UnitType.ARTIST, UnitType.INNKEEPER, UnitType.APOTHECARY]
const enemyTypes: UnitType[] = [] // à définir selon les besoins du jeu

if (adventurerTypes.includes(typeUnit)) {
  return {
    
    maxHealth: baseStat * 10,
    attack: baseStat * 2,
    magic: baseStat * 2,
    agility: baseStat,
    luck: baseStat,
    teamwork: baseStat,
    soloBonusRate: baseStat * 0.1,
  } as IAdventurerStats
}
else if (militaryTypes.includes(typeUnit)) {
  return {
    maxHealth: baseStat * 12,
    attackPower: baseStat * 3,
    defense: baseStat * 2,
    mobility: baseStat* 1.2,
    discipline: baseStat * 1.5,
    armor: baseStat * 1.5,
  } as unknown as    IMilitaryStats
}
else if (citizenTypes.includes(typeUnit)) {
  return {
    productionSpeed: baseStat * 1.5,
    organization: baseStat * 1.2,
    quality: baseStat,
    experience: baseStat * 0.8,
  } as ICitizenStats
}
else if (enemyTypes.includes(typeUnit)) {
  return {
    maxHealth: baseStat * 10,
    attackPower: baseStat * 2,
    defense: baseStat * 2,
  } as IEnemyStats
}
else {
    // Cas par défaut - ne devrait jamais arriver
    throw new Error(`Type d'unité inconnu : ${typeUnit}`)
}

}