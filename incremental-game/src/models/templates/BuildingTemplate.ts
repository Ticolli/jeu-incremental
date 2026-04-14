// models/templates/BuildingTemplate.ts
import { BuildingType, FactionType, ResourceType, SettlementTier } from "../../types/enums"
import type { IBuildingProduction, IResourceCost } from "../../types/interfaces"

// ─── BUILDING TEMPLATE INTERFACE ─────────────────────────────────────────────
export interface IBuildingTemplate {
  type: BuildingType
  name: string                    // displayed to player
  description: string             // displayed to player
  factionType: FactionType
  unlockedAtTier: SettlementTier
  baseMaxUnitCount: number        // max units at level 1
  unitCountPerLevel: number       // additional units per level
  productions: IBuildingProduction[]
  baseCost: IResourceCost[]       // construction cost at level 1
  upgradeCostFactor: number       // scaling factor per level
}

// ─── BUILDING TEMPLATES ───────────────────────────────────────────────────────
export const BUILDING_TEMPLATES: Record<BuildingType, IBuildingTemplate> = {

  // ─── CITIZENS FACTION ──────────────────────────────────────────────────────

  [BuildingType.FARM]: {
    type: BuildingType.FARM,
    name: "Ferme",
    description: "Produit de la nourriture pour sustenter la population.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.HAMLET,
    baseMaxUnitCount: 3,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.FOOD, baseRate: 10 },
    ],
    baseCost: [
      { type: ResourceType.WOOD, amount: 500 },
      { type: ResourceType.GOLD, amount: 200 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.FORGE]: {
    type: BuildingType.FORGE,
    name: "Forge",
    description: "Produit du métal et des outils pour équiper les unités.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.VILLAGE,
    baseMaxUnitCount: 2,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.METAL, baseRate: 5 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 800 },
      { type: ResourceType.STONE, amount: 600 },
      { type: ResourceType.GOLD,  amount: 400 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.MARKET]: {
    type: BuildingType.MARKET,
    name: "Marché",
    description: "Génère de l'or et de l'influence via le commerce.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.TOWN,
    baseMaxUnitCount: 3,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.GOLD,      baseRate: 8 },
      { resourceType: ResourceType.INFLUENCE, baseRate: 2 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 1000 },
      { type: ResourceType.STONE, amount: 800 },
      { type: ResourceType.GOLD,  amount: 600 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.THEATER]: {
    type: BuildingType.THEATER,
    name: "Théâtre",
    description: "Génère de l'influence et de la connaissance via les arts.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.CITY,
    baseMaxUnitCount: 4,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.INFLUENCE,  baseRate: 5 },
      { resourceType: ResourceType.KNOWLEDGE,  baseRate: 2 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 1500 },
      { type: ResourceType.STONE, amount: 1200 },
      { type: ResourceType.GOLD,  amount: 1000 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.TAVERN]: {
    type: BuildingType.TAVERN,
    name: "Taverne",
    description: "Génère de l'or et des mandats citoyens.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.TOWN,
    baseMaxUnitCount: 2,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.GOLD,    baseRate: 6 },
      { resourceType: ResourceType.MANDATE, baseRate: 3 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 800 },
      { type: ResourceType.STONE, amount: 400 },
      { type: ResourceType.GOLD,  amount: 300 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.APOTHECARY]: {
    type: BuildingType.APOTHECARY,
    name: "Apothicaire",
    description: "Soigne les unités blessées et produit des potions.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.CITY,
    baseMaxUnitCount: 2,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.POTION, baseRate: 1 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 1000 },
      { type: ResourceType.STONE, amount: 800 },
      { type: ResourceType.GOLD,  amount: 700 },
    ],
    upgradeCostFactor: 1.35,
  },

  // ─── ADVENTURERS FACTION ───────────────────────────────────────────────────

  [BuildingType.ADVENTURERS_GUILD]: {
    type: BuildingType.ADVENTURERS_GUILD,
    name: "Guilde des Aventuriers",
    description: "Génère des rouleaux de quête et attire de nouveaux aventuriers.",
    factionType: FactionType.ADVENTURERS,
    unlockedAtTier: SettlementTier.VILLAGE,
    baseMaxUnitCount: 4,
    unitCountPerLevel: 2,
    productions: [
      { resourceType: ResourceType.QUEST_SCROLL, baseRate: 3 },
      { resourceType: ResourceType.KNOWLEDGE,    baseRate: 1 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 600 },
      { type: ResourceType.STONE, amount: 400 },
      { type: ResourceType.GOLD,  amount: 500 },
    ],
    upgradeCostFactor: 1.35,
  },

  // ─── MILITARY FACTION ──────────────────────────────────────────────────────

  [BuildingType.BARRACKS]: {
    type: BuildingType.BARRACKS,
    name: "Caserne",
    description: "Entraîne les soldats et génère des ordres de guerre.",
    factionType: FactionType.MILITARY,
    unlockedAtTier: SettlementTier.VILLAGE,
    baseMaxUnitCount: 5,
    unitCountPerLevel: 2,
    productions: [
      { resourceType: ResourceType.WAR_ORDER, baseRate: 3 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 700 },
      { type: ResourceType.STONE, amount: 500 },
      { type: ResourceType.GOLD,  amount: 400 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.ARCHERY_RANGE]: {
    type: BuildingType.ARCHERY_RANGE,
    name: "Champ de Tir",
    description: "Entraîne les archers et génère des ordres de guerre.",
    factionType: FactionType.MILITARY,
    unlockedAtTier: SettlementTier.TOWN,
    baseMaxUnitCount: 4,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.WAR_ORDER, baseRate: 2 },
      { resourceType: ResourceType.GLORY,     baseRate: 1 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 900 },
      { type: ResourceType.STONE, amount: 600 },
      { type: ResourceType.GOLD,  amount: 500 },
    ],
    upgradeCostFactor: 1.35,
  },

  [BuildingType.ARMORY]: {
    type: BuildingType.ARMORY,
    name: "Arsenal",
    description: "Produit du métal et améliore l'équipement des unités militaires.",
    factionType: FactionType.MILITARY,
    unlockedAtTier: SettlementTier.CITY,
    baseMaxUnitCount: 3,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.METAL, baseRate: 4 },
      { resourceType: ResourceType.GLORY, baseRate: 2 },
    ],
    baseCost: [
      { type: ResourceType.WOOD,  amount: 1200 },
      { type: ResourceType.STONE, amount: 1000 },
      { type: ResourceType.METAL, amount: 500 },
      { type: ResourceType.GOLD,  amount: 800 },
    ],
    upgradeCostFactor: 1.35,
  },

  // ─── GENERAL ───────────────────────────────────────────────────────────────

  [BuildingType.TOWN_HALL]: {
    type: BuildingType.TOWN_HALL,
    name: "Mairie",
    description: "Centre administratif du settlement. Génère des mandats et de l'influence.",
    factionType: FactionType.CITIZENS,
    unlockedAtTier: SettlementTier.HAMLET,
    baseMaxUnitCount: 2,
    unitCountPerLevel: 1,
    productions: [
      { resourceType: ResourceType.MANDATE,   baseRate: 5 },
      { resourceType: ResourceType.INFLUENCE, baseRate: 3 },
    ],
    baseCost: [],   // starting building, no cost
    upgradeCostFactor: 1.35,
  },

  [BuildingType.CASTLE]: {
    type: BuildingType.CASTLE,
    name: "Château",
    description: "Centre du pouvoir militaire. Génère de la gloire et des ordres de guerre.",
    factionType: FactionType.MILITARY,
    unlockedAtTier: SettlementTier.CAPITAL,
    baseMaxUnitCount: 6,
    unitCountPerLevel: 2,
    productions: [
      { resourceType: ResourceType.GLORY,     baseRate: 5 },
      { resourceType: ResourceType.WAR_ORDER, baseRate: 4 },
    ],
    baseCost: [
      { type: ResourceType.STONE, amount: 5000 },
      { type: ResourceType.METAL, amount: 3000 },
      { type: ResourceType.GOLD,  amount: 4000 },
    ],
    upgradeCostFactor: 1.35,
  },
}