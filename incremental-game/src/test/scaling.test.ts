import { 
  calculateTierCost,
  calculateEnemyStats,
  calculateGroupAffinity,
  calculateAffinityOnMemberChange,
  calculateBuildingProduction,
} from '../utils/scaling'

import { 
  IAdventurerGroup,
  IAdventurerStats,
  IBuilding,
} from '../types/interfaces'

import { 
  MissionDifficulty,
  DamageType,
} from '../types/enums'


// ─── Tier Cost ────────────────────────────────────────────────────────────────────
describe('scaling', () => {
  it('should return correct cost for tier 1', () => {
    expect(calculateTierCost(1)).toBe(100) // Base cost for tier 1
  })
  it('should return correct cost for tier 2', () => {
    expect(calculateTierCost(2)).toBe(300) // 100 * (2 + 1)^(2 - 1) = 100 * 3^1 = 300
  })
  it('should return correct cost for tier 3', () => {
    expect(calculateTierCost(3)).toBe(900) // 100 * (2 + 1)^(3 - 1) = 100 * 3^2 = 900
  })
  it('should return correct cost for tier 4', () => {
    expect(calculateTierCost(4)).toBe(2700) // 100 * (2 + 1)^(4 - 1) = 100 * 3^3 = 2700
  })
  it('should return correct cost for tier 5', () => {
    expect(calculateTierCost(5)).toBe(8100) // 100 * (2 + 1)^(5 - 1) = 100 * 3^4 = 8100
  })
  it('should return correct cost for tier 6', () => {
    expect(calculateTierCost(6)).toBe(24300) // 100 * (2 + 1)^(6 - 1) = 100 * 3^5 = 24300
  })
  it('should return correct cost for tier 7', () => {
    expect(calculateTierCost(7)).toBe(72900) // 100 * (2 + 1)^(7 - 1) = 100 * 3^6 = 72900
  })
  it('should return correct cost for tier 8', () => {
    expect(calculateTierCost(8)).toBe(218700) // 100 * (2 + 1)^(8 - 1) = 100 * 3^7 = 218700
  })
})

// ─── Enemy Stats ────────────────────────────────────────────────────────────────────
describe('calculateEnemyStats', () => {
  it('should calculate enemy stats correctly for EASY difficulty', () => {
    const baseStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    const level = 1
    const difficulty = MissionDifficulty.EASY
    const expectedStats = { maxHealth: 75, health: 75, attackPower: 15, defense: 8, damageType: DamageType.PHYSICAL }
    expect(calculateEnemyStats(baseStats, level, difficulty)).toEqual(expectedStats)
  })
  it('should calculate enemy stats correctly for NORMAL difficulty', () => {
    const baseStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    const level = 1
    const difficulty = MissionDifficulty.NORMAL
    const expectedStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    expect(calculateEnemyStats(baseStats, level, difficulty)).toEqual(expectedStats)
  })
  it('should calculate enemy stats correctly for HARD difficulty', () => {
    const baseStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    const level = 1
    const difficulty = MissionDifficulty.HARD
    const expectedStats = { maxHealth: 150, health: 150, attackPower: 30, defense: 15, damageType: DamageType.PHYSICAL }
    expect(calculateEnemyStats(baseStats, level, difficulty)).toEqual(expectedStats)
  })
  it('should calculate enemy stats correctly for ELITE difficulty', () => {
    const baseStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    const level = 1
    const difficulty = MissionDifficulty.ELITE
    const expectedStats = { maxHealth: 225, health: 225, attackPower: 45, defense: 23, damageType: DamageType.PHYSICAL }
    expect(calculateEnemyStats(baseStats, level, difficulty)).toEqual(expectedStats)
  })
  it('should calculate enemy stats correctly for LEGENDARY difficulty', () => {
    const baseStats = { maxHealth: 100, health: 100, attackPower: 20, defense: 10, damageType: DamageType.PHYSICAL }
    const level = 1
    const difficulty = MissionDifficulty.LEGENDARY
    const expectedStats = { maxHealth: 350, health: 350, attackPower: 70, defense: 35, damageType: DamageType.PHYSICAL }
    expect(calculateEnemyStats(baseStats, level, difficulty)).toEqual(expectedStats)
  })
})

describe('calculateGroupAffinity', () => {
  it('should calculate group affinity correctly', () => {
    const group: IAdventurerGroup = {
      id: 'group1',
      name: 'Test Group',
      unitIds: ['unit1', 'unit2', 'unit3'],
      affinity: 0,
      affinityBonus: 0,
      missionsCompleted: 4, // 20% bonus
    }
    const unitStatsMap = {
      'unit1': { teamwork: 10 } as IAdventurerStats,
      'unit2': { teamwork: 20 } as IAdventurerStats,
      'unit3': { teamwork: 30 } as IAdventurerStats,
    }
    const expectedAffinity = 24  // ((10 + 20 + 30) / 3) * 1.20 = 24 
    expect(calculateGroupAffinity(group, unitStatsMap)).toBe(expectedAffinity)
  })
  it('should cap group affinity at 100', () => {
    const group: IAdventurerGroup = {
      id: 'group1',
      name: 'Test Group',
      unitIds: ['unit1', 'unit2', 'unit3'],
      affinity: 0,
      affinityBonus: 0,
      missionsCompleted: 10, // 50% bonus
    }
    const unitStatsMap = {
      'unit1': { teamwork: 100 } as IAdventurerStats,
      'unit2': { teamwork: 100 } as IAdventurerStats,
      'unit3': { teamwork: 100 } as IAdventurerStats,
    }
    const expectedAffinity = 100 // ((100 + 100 + 100) / 3) * 1.50 = 150, capped at 100
    expect(calculateGroupAffinity(group, unitStatsMap)).toBe(expectedAffinity)
  })
})

describe('calculateAffinityOnMemberChange', () => {
  it('should calculate affinity change when a member joins', () => {
    const group: IAdventurerGroup = {
      id: 'group1',
      name: 'Test Group',
      unitIds: ['unit1', 'unit2'],
      affinity: 50,
      affinityBonus: 0,
      missionsCompleted: 4, // 20% bonus
    }
    const unitStatsMap = {
      'unit1': { teamwork: 10 } as IAdventurerStats,
      'unit2': { teamwork: 20 } as IAdventurerStats,
      'unit3': { teamwork: 30 } as IAdventurerStats,
    }
    const expectedAffinity = 24 // ((10 + 20 + 30) / 3) * 1.20 = 24
    expect(calculateAffinityOnMemberChange(group, unitStatsMap, 'unit3', false)).toBe(expectedAffinity)
  })
  it('should calculate affinity change when a member leaves', () => {
    const group: IAdventurerGroup = {
      id: 'group1',
      name: 'Test Group',
      unitIds: ['unit1', 'unit2', 'unit3'],
      affinity: 80,
      affinityBonus: 0,
      missionsCompleted: 4, // 20% bonus
    }
    const unitStatsMap = {
      'unit1': { teamwork: 10 } as IAdventurerStats,
      'unit2': { teamwork: 20 } as IAdventurerStats,
      'unit3': { teamwork: 30 } as IAdventurerStats,
    }
    const expectedAffinity = 18 // ((10 + 20) / 2) * 1.20 = 18
    expect(calculateAffinityOnMemberChange(group, unitStatsMap, 'unit3', true)).toBe(expectedAffinity)
  })
})

describe('calculateBuildingProduction', () => {
  // Helper — only unitCount and level matter for this function
  const createTestBuilding = (unitCount: number, level: number) => ({
    unitCount,
    level,
  } as unknown as IBuilding)

  it('should calculate production correctly at level 3 with talent bonus', () => {
    const building = createTestBuilding(5, 3)
    const talentBonus = 1.2
    const expected = Math.round(5 * 10 * Math.pow(1.5, 2) * 1.2)
    expect(calculateBuildingProduction(building, talentBonus)).toBe(expected)
  })

  it('should calculate production correctly at level 2 without talent bonus', () => {
    const building = createTestBuilding(3, 2)
    const expected = Math.round(3 * 10 * Math.pow(1.5, 1))
    expect(calculateBuildingProduction(building)).toBe(expected)
  })

  it('should calculate production correctly at level 1 with talent bonus', () => {
    const building = createTestBuilding(3, 1)
    const talentBonus = 1.5
    const expected = Math.round(3 * 10 * Math.pow(1.5, 0) * talentBonus)
    expect(calculateBuildingProduction(building, talentBonus)).toBe(expected)
  })
})