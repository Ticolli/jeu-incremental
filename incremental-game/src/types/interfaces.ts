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
  AttackRange,        
  GachaPoolType,    
  ThreatType,
  ThreatLevel,
} from "./enums"

// ─── STATS ───────────────────────────────────────────────────────────────────
export interface IAdventurerStats {
  health: number
  maxHealth: number
  attack: number
  magic: number
  agility: number
  luck: number
  elementType: ElementType
  teamwork: number          // bonus en groupe, malus si solo
  soloBonusRate: number     // % de bonus stats si envoyé seul
  affinity: number          // augmente avec le temps en groupe
}

// ─── STATS MILITAIRES ────────────────────────────────────────────────────────
export interface IMilitaryStats {
  health: number
  maxHealth: number
  attackPower: number
  attackType: ElementType
  armor: number
  range: AttackRange
  mobility: number
  discipline: number        // augmente avec l'expérience au combat
}

// ─── STATS CITOYENS ──────────────────────────────────────────────────────────
export interface ICitizenStats {
  productionSpeed: number
  organization: number
  quality: number
  experience: number        // augmente avec le temps en activité
}

// ─── STATS ENNEMIS ───────────────────────────────────────
export interface IEnemyStats {
  health: number
  maxHealth: number
  attackPower: number
  defense: number
  elementType: ElementType
}

// ─── RESSOURCES ──────────────────────────────────────────────────────────────
export interface IResource {
  type: ResourceType
  amount: number
  maxAmount: number
  regenRate: number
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
  stats: IAdventurerStats | IMilitaryStats | ICitizenStats
  battlePosition?: BattlePosition
  currentMissionId?: string
}

// ─── GROUPE D'AVENTURIERS ────────────────────────────────────────────────────
export interface IAdventurerGroup {
  id: string
  name: string
  unitIds: string[]         // max 6 aventuriers
  affinityBonus: number     // bonus calculé selon l'affinité des membres
  missionsCompleted: number
}

// ─── LEADER (unité unique créée par le joueur) ────────────────────────────────
export interface ILeader {
  id: string
  name: string              // nom choisi par le joueur
  title: string             // évolue avec le tier du settlement
  stats: ICitizenStats
  level: number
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
  expiresAt: number | null          // timestamp expiration, null = pas de timer
  isObligatory: boolean             // mission obligatoire suite à une menace
  threatType?: ThreatType           // menace liée si mission obligatoire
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
  energyResource: IResource
  talentTreeId: string
  gachaPool: IGachaPool     // ← nouveau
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
  statBonus?: Partial<IAdventurerStats> | Partial<IMilitaryStats> | Partial<ICitizenStats>  
  productionBonus?: number    // % de bonus de production
  energyRegenBonus?: number   // % de bonus de régén d'énergie
}

export interface ITalentTree {
  id: string
  factionType: FactionType
  nodes: ITalentNode[]
}

// ─── GACHA ───────────────────────────────────────────────────────────────────
export interface IGachaPool {
  type: GachaPoolType
  invocationCost: IResourceCost[]
  pityCounter: number
  pityThreshold: number     // nombre d'invocations avant garantie
  rates: Record<UnitRarity, number>  // taux de drop par rareté
}

// ─── MENACES ─────────────────────────────────────────────────────────────────
export interface IThreatDebuff {
  description: string
  productionMultiplier?: number   // ex: 0.8 = -20%
  priceMultiplier?: number        // ex: 1.15 = +15%
  statMultiplier?: number         // ex: 0.9 = -10%
}

export interface IActiveThreat {
  type: ThreatType
  level: ThreatLevel
  missionsRequired: number
  missionsCompleted: number
  debuffs: IThreatDebuff[]
  triggeredAt: number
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
  activeThreats: IActiveThreat[]   // max 2, géré par la logique
  missionSkipCounter: Record<FactionType, number>
  maxSimultaneousThreats: number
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
  baseStats: IEnemyStats           // stats au niveau 1, scalées ensuite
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