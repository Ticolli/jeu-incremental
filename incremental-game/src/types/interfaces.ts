// types/interfaces.ts
import {
  SettlementTier,
  FactionType,
  ResourceType,
  UnitRarity,
  UnitStatus,
  UnitType,
  MissionType,
  MissionStatus,
  ElementType,
  BuildingType,
  GameEventType,
  BattleActionType,
  BattleOutcome,
  BattlePosition,
  CitizenActivityType,
} from "./enums"

// ─── STATS ───────────────────────────────────────────────────────────────────
export interface IStats {
  health: number
  maxHealth: number
  attack: number
  defense: number
  agility: number
  magic: number
  luck: number
  speed: number
  elementType: ElementType
}

// ─── RESSOURCES ──────────────────────────────────────────────────────────────
export interface IResource {
  type: ResourceType
  amount: number
  maxAmount: number
  regenRate: number      // montant régénéré par seconde
}

// ─── UNITÉS ──────────────────────────────────────────────────────────────────
export interface IUnit {
  id: string
  name: string
  type: UnitType
  factionType: FactionType
  rarity: UnitRarity
  status: UnitStatus
  level: number
  experience: number
  stats: IStats
  // TODO: ArmyManager - Activer quand le positionnement militaire sera implémenté
  battlePosition?: BattlePosition
  // TODO: BattleViewer - Activer quand le combat viewer sera implémenté
  currentMissionId?: string
}

// ─── BÂTIMENTS ───────────────────────────────────────────────────────────────
export interface IBuilding {
  id: string
  type: BuildingType
  name: string
  level: number
  factionType: FactionType
  unlockedAtTier: SettlementTier
  unitCount: number
  maxUnitCount: number
  productionRate: number    // ressources générées par seconde
  productionType: ResourceType
  upgradeCost: IResourceCost[]
}

// ─── COÛT EN RESSOURCES ──────────────────────────────────────────────────────
export interface IResourceCost {
  type: ResourceType
  amount: number
}

// ─── MISSIONS ────────────────────────────────────────────────────────────────
export interface IMission {
  id: string
  name: string
  type: MissionType
  status: MissionStatus
  factionType: FactionType
  requiredTier: SettlementTier
  energyCost: number          // coût en Mandate/QuestScroll/WarOrder
  duration: number            // durée en secondes
  startedAt?: number          // timestamp de début
  assignedUnitIds: string[]
  rewards: IResourceCost[]
  // TODO: BattleViewer - Activer quand le combat viewer sera implémenté
  dungeonTemplateId?: string
}

// ─── FACTION ─────────────────────────────────────────────────────────────────
export interface IFaction {
  id: string
  type: FactionType
  name: string
  unlockedAtTier: SettlementTier
  unitIds: string[]
  buildingIds: string[]
  energyResource: IResource   // Mandate | QuestScroll | WarOrder
  talentTreeId: string
}

// ─── TALENT TREE ─────────────────────────────────────────────────────────────
export interface ITalentNode {
  id: string
  name: string
  description: string
  cost: IResourceCost[]
  isUnlocked: boolean
  requiredNodeIds: string[]   // noeuds à débloquer avant celui-ci
  effect: ITalentEffect
}

export interface ITalentEffect {
  statBonus?: Partial<IStats>
  productionBonus?: number    // % de bonus de production
  energyRegenBonus?: number   // % de bonus de régén d'énergie
}

export interface ITalentTree {
  id: string
  factionType: FactionType
  nodes: ITalentNode[]
}

// ─── SETTLEMENT ──────────────────────────────────────────────────────────────
export interface ISettlement {
  id: string
  name: string
  tier: SettlementTier
  factionIds: string[]
  buildingIds: string[]
  resources: Record<ResourceType, IResource>
  population: number
  maxPopulation: number
}

// ─── EVENTS ──────────────────────────────────────────────────────────────────
export interface IGameEvent {
  id: string
  type: GameEventType
  name: string
  description: string
  minTier: SettlementTier     // tier minimum pour que l'event se déclenche
  probability: number         // 0 à 1
  cooldown: number            // secondes avant que l'event puisse se redéclencher
  lastTriggeredAt?: number
  penalties: IResourceCost[]
  duration: number
}

// ─── TEMPLATES (données fixes des donjons et ennemis) ────────────────────────
export interface IEnemyTemplate {
  id: string
  name: string
  elementType: ElementType
  weaknesses: ElementType[]
  resistances: ElementType[]
  baseStats: IStats           // stats au niveau 1, scalées ensuite
}

export interface IDungeonTemplate {
  id: string
  name: string
  description: string
  requiredTier: SettlementTier
  enemyTemplateIds: string[]
  possibleRewards: IResourceCost[]
  // TODO: BattleViewer - Activer quand le combat viewer sera implémenté
  // battleTheme?: string
  // backgroundAsset?: string
}

// ─── COMBAT (structures pour le futur BattleViewer) ──────────────────────────
// TODO: BattleViewer - Ces interfaces seront utilisées dans BattleService.ts
export interface IBattleAction {
  type: BattleActionType
  actorId: string
  targetId: string
  damage?: number
  elementType?: ElementType
}

export interface IBattleLog {
  turn: number
  actions: IBattleAction[]
  summary: string
}

export interface IBattleResult {
  outcome: BattleOutcome
  logs: IBattleLog[]
  casualties: string[]        // ids des unités mortes
  rewards: IResourceCost[]
  // Feedback pédagogique pour le joueur
  analysis: {
    averageDamageDealt: number
    averageDamageTaken: number
    totalTurns: number
    suggestion: string        // "Tes dégâts étaient insuffisants..."
  }
}

// ─── MINI-JEU CITOYENS (structure pour le futur) ─────────────────────────────
// TODO: CitizenMiniGame - Ces interfaces seront utilisées dans components/citizens
export interface ICitizenActivity {
  type: CitizenActivityType
  rhythmPattern: number[]     // timing des inputs attendus en ms
  bonusMultiplier: number     // multiplicateur de production si réussi
}