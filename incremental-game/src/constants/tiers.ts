// constants/tiers.ts
import { SettlementTier, ResourceType } from "../types/enums"
import type { IResourceCost } from "../types/interfaces"

// ─── TIER NAMES (displayed to the player) ────────────────────────────────────
export const TIER_NAMES: Record<SettlementTier, string> = {
  [SettlementTier.HAMLET]:           "Hameau",
  [SettlementTier.VILLAGE]:          "Village",
  [SettlementTier.TOWN]:             "Bourg",
  [SettlementTier.CITY]:             "Cité",
  [SettlementTier.CAPITAL]:          "Capitale",
  [SettlementTier.KINGDOM]:          "Royaume",
  [SettlementTier.EMPIRE]:           "Empire",
  [SettlementTier.LEGENDARY_EMPIRE]: "Empire Légendaire",
}

// ─── TIER POPULATION ─────────────────────────────────────────────────────────
export const TIER_MAX_POPULATION: Record<SettlementTier, number> = {
  [SettlementTier.HAMLET]:           5,
  [SettlementTier.VILLAGE]:          15,
  [SettlementTier.TOWN]:             35,
  [SettlementTier.CITY]:             65,
  [SettlementTier.CAPITAL]:          110,
  [SettlementTier.KINGDOM]:          160,
  [SettlementTier.EMPIRE]:           230,
  [SettlementTier.LEGENDARY_EMPIRE]: 300,
}

// ─── TIER SCALING ─────────────────────────────────────────────────────────────
// Base costs per resource at tier 1 — scaled by calculateTierCost()
// HAMLET has no unlock cost — it's the starting tier
export const TIER_BASE_COSTS: Record<ResourceType, number> = {
  [ResourceType.GOLD]:        50000,
  [ResourceType.FOOD]:        30000,
  [ResourceType.WOOD]:        40000,
  [ResourceType.STONE]:       20000,
  [ResourceType.METAL]:       10000,
  // Not used for tier unlock
  [ResourceType.POPULATION]:  0,
  [ResourceType.MANDATE]:     0,
  [ResourceType.QUEST_SCROLL]:0,
  [ResourceType.WAR_ORDER]:   0,
  [ResourceType.MAGIC_GEM]:   0,
  [ResourceType.GLORY]:       0,
  [ResourceType.KNOWLEDGE]:   0,
  [ResourceType.INFLUENCE]:   0,
  [ResourceType.POTION]:      0,
}

// Scaling factor between tiers — cost multiplies by this value each tier
export const TIER_SCALING_FACTOR = 2.5

// Resources required to unlock each tier
// Higher tiers require more diverse resources
export const TIER_UNLOCK_RESOURCES: Record<SettlementTier, ResourceType[]> = {
  [SettlementTier.HAMLET]:           [],   // starting tier, no cost
  [SettlementTier.VILLAGE]:          [ResourceType.GOLD, ResourceType.WOOD, ResourceType.FOOD],
  [SettlementTier.TOWN]:             [ResourceType.GOLD, ResourceType.WOOD, ResourceType.FOOD, ResourceType.STONE],
  [SettlementTier.CITY]:             [ResourceType.GOLD, ResourceType.WOOD, ResourceType.STONE, ResourceType.METAL],
  [SettlementTier.CAPITAL]:          [ResourceType.GOLD, ResourceType.STONE, ResourceType.METAL],
  [SettlementTier.KINGDOM]:          [ResourceType.GOLD, ResourceType.STONE, ResourceType.METAL, ResourceType.GLORY],
  [SettlementTier.EMPIRE]:           [ResourceType.GOLD, ResourceType.METAL, ResourceType.GLORY, ResourceType.INFLUENCE],
  [SettlementTier.LEGENDARY_EMPIRE]: [ResourceType.GOLD, ResourceType.METAL, ResourceType.GLORY, ResourceType.INFLUENCE, ResourceType.MAGIC_GEM],
}

// ─── TIER UNLOCK CONDITIONS ───────────────────────────────────────────────────
// Minimum population required to unlock each tier
export const TIER_POPULATION_REQUIREMENT: Record<SettlementTier, number> = {
  [SettlementTier.HAMLET]:           0,
  [SettlementTier.VILLAGE]:          4,
  [SettlementTier.TOWN]:             12,
  [SettlementTier.CITY]:             30,
  [SettlementTier.CAPITAL]:          60,
  [SettlementTier.KINGDOM]:          100,
  [SettlementTier.EMPIRE]:           150,
  [SettlementTier.LEGENDARY_EMPIRE]: 220,
}

// ─── TIER BUILDINGS UNLOCKED ──────────────────────────────────────────────────
// Which buildings become available at each tier
import { BuildingType } from "../types/enums"

export const TIER_BUILDINGS_UNLOCKED: Record<SettlementTier, BuildingType[]> = {
  [SettlementTier.HAMLET]: [
    BuildingType.FARM,
    BuildingType.TOWN_HALL,
  ],
  [SettlementTier.VILLAGE]: [
    BuildingType.FORGE,
    BuildingType.ADVENTURERS_GUILD,
    BuildingType.BARRACKS,
  ],
  [SettlementTier.TOWN]: [
    BuildingType.MARKET,
    BuildingType.ARCHERY_RANGE,
    BuildingType.TAVERN,
  ],
  [SettlementTier.CITY]: [
    BuildingType.THEATER,
    BuildingType.ARMORY,
    BuildingType.APOTHECARY,
  ],
  [SettlementTier.CAPITAL]: [
    BuildingType.CASTLE,
  ],
  [SettlementTier.KINGDOM]:          [],
  [SettlementTier.EMPIRE]:           [],
  [SettlementTier.LEGENDARY_EMPIRE]: [],
}

// Max building level unlocked per tier — +5 levels per tier
export const TIER_MAX_BUILDING_LEVEL: Record<SettlementTier, number> = {
  [SettlementTier.HAMLET]:           5,
  [SettlementTier.VILLAGE]:          10,
  [SettlementTier.TOWN]:             15,
  [SettlementTier.CITY]:             20,
  [SettlementTier.CAPITAL]:          25,
  [SettlementTier.KINGDOM]:          30,
  [SettlementTier.EMPIRE]:           35,
  [SettlementTier.LEGENDARY_EMPIRE]: 40,
}

// ─── TIER UTILITY ─────────────────────────────────────────────────────────────
// Returns the next tier or null if already at max
export function getNextTier(current: SettlementTier): SettlementTier | null {
  if (current === SettlementTier.LEGENDARY_EMPIRE) return null
  return (current + 1) as SettlementTier
}

// Returns true if the settlement meets population requirement for next tier
export function meetsPopulationRequirement(
  current: SettlementTier,
  population: number
): boolean {
  const next = getNextTier(current)
  if (!next) return false
  return population >= TIER_POPULATION_REQUIREMENT[next]
}

// Returns the unlock cost for a given tier using scaling
export function getTierUnlockCost(tier: SettlementTier): IResourceCost[] {
  const resources = TIER_UNLOCK_RESOURCES[tier]
  if (resources.length === 0) return []

  return resources.map(resourceType => ({
    type: resourceType,
    amount: Math.round(
      TIER_BASE_COSTS[resourceType] * Math.pow(TIER_SCALING_FACTOR, tier - 1)
    ),
  }))
}