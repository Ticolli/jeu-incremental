import { UnitType, UnitRarity, MissionDifficulty } from '../types/enums'
import { IAdventurerStats, IMilitaryStats, ICitizenStats, IEnemyStats, IAdventurerGroup, IBuilding } from '../types/interfaces'

// ─── Tier Cost ────────────────────────────────────────────────────────────────────
export function calculateTierCost(
    tier: number
): number {
  // Base cost for tier 1
  const baseCost = 100
  // Multiplier for subsequent tiers
  const multiplier = 2
  // Calculate cost for the specified tier
  return baseCost * Math.pow(multiplier + 1, tier - 1)
}

// ─── Unit Stats ────────────────────────────────────────────────────────────────────
export function calculateUnitStats(
    level: number, 
    rarity: UnitRarity, 
    typeUnit: UnitType
): IAdventurerStats | IMilitaryStats | ICitizenStats | IEnemyStats {
  // Base coefficients for stats based on rarity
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

  // Base coefficients per unit type - all set to 1 for now
  // Adjust later for balancing purposes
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
  // Base stat calculated from level, rarity and unit type
  const baseStat = level * rarityCoefficient * typeCoefficient

  // Determine faction based on unit type
  const adventurerTypes = [UnitType.WARRIOR,UnitType.ARCHER, UnitType.MAGE, UnitType.ROGUE, UnitType.TANK, UnitType.PRIEST]
  const militaryTypes = [UnitType.KNIGHT_ORDER, UnitType.MAGE_ORDER, UnitType.COMBAT_PRIEST, UnitType.ARCHER_UNIT, UnitType.COMMANDER]
  const citizenTypes = [UnitType.LEADER,UnitType.FARMER, UnitType.BLACKSMITH, UnitType.ARTIST, UnitType.INNKEEPER, UnitType.APOTHECARY]
  const enemyTypes: UnitType[] = [] // To be defined based on game needs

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
      mobility: baseStat * 1.2,
      discipline: baseStat * 1.5,
      armor: baseStat * 1.5,
    } as unknown as IMilitaryStats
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
    // Should never happen
    throw new Error(`Unknown unit type: ${typeUnit}`)
  }
}

function getDifficultyMultiplier(difficulty: MissionDifficulty): number {
  switch (difficulty) {
    case MissionDifficulty.EASY:
      return 0.75
    case MissionDifficulty.NORMAL:
      return 1
    case MissionDifficulty.HARD:
      return 1.5
    case MissionDifficulty.ELITE:
      return 2.25
    case MissionDifficulty.LEGENDARY:
      return 3.5
    default:
      throw new Error(`Unknown mission difficulty: ${difficulty}`)
  }
}

// ─── Group Affinity ────────────────────────────────────────────────────────────────────
export function calculateGroupAffinity(
    group: IAdventurerGroup, 
    unitStatsMap: Record<string, 
    IAdventurerStats>
): number {
  let affinity = 0
  let totalTeamwork = 0
  // Affinity increases by 5% per completed mission
  const scalingFactor = 1 + (group.missionsCompleted * 0.05)

  // Calculate affinity based on group units teamwork average
  for (const unitId of group.unitIds) {
    const stats = unitStatsMap[unitId]
    if (stats) {
      totalTeamwork += stats.teamwork
    }
  }

  // Average teamwork across all group members
  affinity = totalTeamwork / group.unitIds.length
  // Apply scaling factor
  affinity *= scalingFactor
  // Cap affinity at 100
  return Math.min(affinity, 100)
}

// ─── Affinity Change on Member Join/Leave ────────────────────────────────────────────────────────────────────
export function calculateAffinityOnMemberChange(
  group: IAdventurerGroup, 
  unitStatsMap: Record<string, IAdventurerStats>, 
  unitId: string, 
  isLeaving: boolean
): number {
  // Create a copy to avoid mutating the original object
  const updatedGroup = { ...group }

  if (isLeaving) {
    // Remove the leaving member from the group
    updatedGroup.unitIds = updatedGroup.unitIds.filter(id => id !== unitId)
    // Apply 20% affinity penalty when a member leaves
    updatedGroup.affinity = group.affinity * 0.8
    // Reset bonus — will be recalculated in calculateGroupAffinity
    updatedGroup.affinityBonus = 0
  } else {
    // Add the new member to the group
    updatedGroup.unitIds.push(unitId)
    // Apply 15% affinity penalty when a new member joins
    updatedGroup.affinity = group.affinity * 0.85
  }

  // Recalculate affinity based on updated group composition
  return calculateGroupAffinity(updatedGroup, unitStatsMap)
}


// ─── Building Production ────────────────────────────────────────────────────────────────────
export function calculateBuildingProduction(
  building: IBuilding,
  talentBonus: number = 1
): number {
  // Base production per unit
  const baseProductionPerUnit = 10
  // Level multiplier — each level increases production by 50%
  const levelMultiplier = Math.pow(1.5, building.level - 1)
  // Calculate total production
  const productionRate = building.unitCount * baseProductionPerUnit * levelMultiplier * talentBonus

  return Math.round(productionRate)
}

export function calculateEnemyStats(
  baseStats: IEnemyStats,
  level: number,
  difficulty: MissionDifficulty
): IEnemyStats {
  const diffMultiplier = getDifficultyMultiplier(difficulty)
  const levelMultiplier = 1 + (level - 1) * 0.1

  // Calculate maxHealth once and reuse it for health
  const maxHealth = Math.round(baseStats.maxHealth * diffMultiplier * levelMultiplier)

  return {
    maxHealth,
    health: maxHealth,              // starts with full health
    attackPower: Math.round(baseStats.attackPower * diffMultiplier * levelMultiplier),
    defense: Math.round(baseStats.defense * diffMultiplier * levelMultiplier),
    damageType: baseStats.damageType,
  }
}