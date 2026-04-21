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
  MissionDifficulty,
  DamageType,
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
  SkillType,
  SkillTarget,
} from "./enums"

// ─── ADVENTURER STATS ────────────────────────────────────────────────────────
export interface IAdventurerStats {
  health: number
  maxHealth: number
  attack: number
  magic: number
  agility: number
  luck: number
  damageType: DamageType
  elementType: ElementType
  teamwork: number          // group bonus, penalty if solo
  soloBonusRate: number     // % stat bonus if sent alone
}

// ─── MILITARY STATS ──────────────────────────────────────────────────────────
export interface IMilitaryStats {
  health: number
  maxHealth: number
  attackPower: number
  damageType: DamageType
  attackType: ElementType
  armor: number
  range: AttackRange
  mobility: number
  discipline: number        // increases with combat experience
}

// ─── CITIZEN STATS ───────────────────────────────────────────────────────────
export interface ICitizenStats {
  productionSpeed: number
  organization: number
  quality: number
  experience: number        // increases with time in activity
}

// ─── ENEMY STATS ─────────────────────────────────────────────────────────────
export interface IEnemyStats {
  health: number
  maxHealth: number
  attackPower: number
  defense: number
  damageType: DamageType
}

// ─── RESOURCE ────────────────────────────────────────────────────────────────
export interface IResource {
  type: ResourceType
  amount: number
  maxAmount: number
  regenRate: number
}

// ─── UNIT ────────────────────────────────────────────────────────────────────
export interface IUnit {
  id: string
  name: string
  type: UnitType
  factionType: FactionType
  rarity: UnitRarity
  skills: ISkill[]
  status: UnitStatus
  level: number
  experience: number
  stats: IAdventurerStats | IMilitaryStats | ICitizenStats
  battlePosition?: BattlePosition
  currentMissionId?: string
}

// ─── ADVENTURER GROUP ────────────────────────────────────────────────────────
export interface IAdventurerGroup {
  id: string
  name: string
  unitIds: string[]
  affinity: number          // 0 to 100, belongs to the group
  affinityBonus: number     // bonus calculated from affinity
  missionsCompleted: number
}

// ─── LEADER (unique unit created by the player) ───────────────────────────────
export interface ILeader {
  id: string
  name: string              // name chosen by the player
  title: string             // evolves with settlement tier
  stats: ICitizenStats
  level: number
}

// ─── BUILDING ────────────────────────────────────────────────────────────────
export interface IBuilding {
  id: string
  type: BuildingType
  name: string
  level: number
  factionType: FactionType
  unlockedAtTier: SettlementTier
  unitCount: number
  maxUnitCount: number
  productions: IBuildingProduction[]
  upgradeCost: IResourceCost[]
}

export interface IBuildingProduction {
  resourceType: ResourceType
  baseRate: number        // production rate at level 1
}

// ─── RESOURCE COST ───────────────────────────────────────────────────────────
export interface IResourceCost {
  type: ResourceType
  amount: number
}

// ─── MISSION ─────────────────────────────────────────────────────────────────
export interface IMission {
  id: string
  name: string
  type: MissionType
  status: MissionStatus
  factionType: FactionType
  requiredTier: SettlementTier
  energyCost: number          // cost in Mandate/QuestScroll/WarOrder
  duration: number            // duration in seconds
  startedAt?: number          // start timestamp
  assignedUnitIds: string[]
  rewards: IResourceCost[]
  expiresAt: number | null          // expiration timestamp, null = no timer
  isObligatory: boolean             // obligatory mission following a threat
  threatType?: ThreatType           // linked threat if obligatory mission
  // TODO: BattleViewer - Enable when battle viewer is implemented
  dungeonTemplateId?: string
  difficulty: MissionDifficulty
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
  gachaPool: IGachaPool
}

// ─── TALENT TREE ─────────────────────────────────────────────────────────────
export interface ITalentNode {
  id: string
  name: string
  description: string
  cost: IResourceCost[]
  isUnlocked: boolean
  requiredNodeIds: string[]   // nodes to unlock before this one
  effect: ITalentEffect
}

export interface ITalentEffect {
  statBonus?: Partial<IAdventurerStats> | Partial<IMilitaryStats> | Partial<ICitizenStats>
  productionBonus?: number    // % production bonus
  energyRegenBonus?: number   // % energy regen bonus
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
  pityThreshold: number     // number of invocations before guaranteed rare
  rates: Record<UnitRarity, number>  // drop rates per rarity
}

// ─── THREATS ─────────────────────────────────────────────────────────────────
export interface IThreatDebuff {
  description: string
  productionMultiplier?: number   // e.g. 0.8 = -20%
  priceMultiplier?: number        // e.g. 1.15 = +15%
  statMultiplier?: number         // e.g. 0.9 = -10%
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
  activeThreats: IActiveThreat[]   // max 2, managed by logic
  missionSkipCounter: Record<FactionType, number>
  maxSimultaneousThreats: number
}

// ─── GAME EVENT ──────────────────────────────────────────────────────────────
export interface IGameEvent {
  id: string
  type: GameEventType
  name: string
  description: string
  minTier: SettlementTier     // minimum tier to trigger the event
  probability: number         // 0 to 1
  cooldown: number            // seconds before event can trigger again
  lastTriggeredAt?: number
  penalties: IResourceCost[]
  duration: number
}

// ─── TEMPLATES (fixed dungeon and enemy data) ─────────────────────────────────
export interface IEnemyTemplate {
  id: string
  name: string
  elementType: ElementType
  naturalWeakness: ElementType[]
  naturalResistance: ElementType[]
  baseStats: IEnemyStats           // stats at level 1, scaled afterwards
}

export interface IDungeonTemplate {
  id: string
  name: string
  description: string
  requiredTier: SettlementTier
  enemyTemplateIds: string[]
  possibleRewards: IResourceCost[]
  // TODO: BattleViewer - Enable when battle viewer is implemented
  // battleTheme?: string
  // backgroundAsset?: string
}

// ─── SKILLS (for future implementation) ─────────────────────────────────────────────
export interface ISkill {
  id: string
  name: string
  type: SkillType
  target: SkillTarget
  description: string
  // Trigger condition for TRIGGERED skills
  triggerCondition?: string
  // Effects
  damageMultiplier?: number
  healAmount?: number
  statBonus?: Partial<IAdventurerStats> | Partial<IMilitaryStats> | Partial<ICitizenStats>
  productionBonus?: number
  duration?: number           // number of turns for temporary effects
  cooldown?: number           // turns before skill can be reused
  // Minimum rarity required to have this skill
  minRarity: UnitRarity
}

// ─── COMBAT (structures for future BattleViewer) ──────────────────────────────
// TODO: BattleViewer - These interfaces will be used in BattleService.ts
export interface IBattleAction {
  type: BattleActionType
  actorId: string
  targetId: string
  damage?: number
  damageType?: DamageType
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
  casualties: string[]        // ids of dead units
  rewards: IResourceCost[]
  // Pedagogical feedback for the player
  analysis: {
    averageDamageDealt: number
    averageDamageTaken: number
    totalTurns: number
    suggestion: string        // "Your damage output was insufficient..."
  }
}

// ─── CITIZEN MINI-GAME (structure for the future) ────────────────────────────
// TODO: CitizenMiniGame - These interfaces will be used in components/citizens
export interface ICitizenActivity {
  type: CitizenActivityType
  rhythmPattern: number[]     // expected input timings in ms
  bonusMultiplier: number     // production multiplier if successful
}