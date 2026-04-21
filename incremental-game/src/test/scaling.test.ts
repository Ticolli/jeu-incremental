import { 
  calculateTierCost,
  calculateEnemyStats,
  calculateGroupAffinity,
  calculateAffinityOnMemberChange,
  calculateBuildingProduction,
} from '../utils/scaling'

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
