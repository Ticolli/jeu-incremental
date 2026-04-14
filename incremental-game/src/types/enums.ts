// types/enums.ts

// ─── SETTLEMENT ──────────────────────────────────────────────────────────────
export enum SettlementTier {
  HAMLET = 1,
  VILLAGE = 2,
  TOWN = 3,
  CITY = 4,
  CAPITAL = 5,
  KINGDOM = 6,
  EMPIRE = 7,
  LEGENDARY_EMPIRE = 8,
}

// ─── FACTIONS ────────────────────────────────────────────────────────────────
export enum FactionType {
  CITIZENS = "CITIZENS",
  ADVENTURERS = "ADVENTURERS",
  MILITARY = "MILITARY",
}

// ─── RESSOURCES ──────────────────────────────────────────────────────────────
export enum ResourceType {
  // Ressources de base
  GOLD = "GOLD",
  FOOD = "FOOD",
  WOOD = "WOOD",
  STONE = "STONE",
  METAL = "METAL",
  POPULATION = "POPULATION",
  // Ressources d'énergie par faction
  MANDATE = "MANDATE",
  QUEST_SCROLL = "QUEST_SCROLL",
  WAR_ORDER = "WAR_ORDER",
  // Ressources rares
  MAGIC_GEM = "MAGIC_GEM",
  GLORY = "GLORY",
  KNOWLEDGE = "KNOWLEDGE",
  INFLUENCE = "INFLUENCE",
  POTION = "POTION",
}

// ─── UNITÉS ──────────────────────────────────────────────────────────────────
export enum UnitRarity {
  F = "F",
  E = "E",
  D = "D",
  C = "C",
  B = "B",
  A = "A",
  S = "S",
  SS = "SS",
  SSS = "SSS",
}

export enum UnitStatus {
  IDLE = "IDLE",
  ON_MISSION = "ON_MISSION",
  WOUNDED = "WOUNDED",
  DEAD = "DEAD",
}

export enum UnitType {
  // Aventuriers
  WARRIOR = "WARRIOR",
  MAGE = "MAGE",
  ROGUE = "ROGUE",
  TANK = "TANK",
  PRIEST = "PRIEST",
  ARCHER = "ARCHER",
  // Militaires
  KNIGHT_ORDER = "KNIGHT_ORDER",
  MAGE_ORDER = "MAGE_ORDER",
  COMBAT_PRIEST = "COMBAT_PRIEST",
  ARCHER_UNIT = "ARCHER_UNIT",
  COMMANDER = "COMMANDER",
  // Citoyens
  LEADER = "LEADER",
  FARMER = "FARMER",
  BLACKSMITH = "BLACKSMITH",
  ARTIST = "ARTIST",
  INNKEEPER = "INNKEEPER",
  APOTHECARY = "APOTHECARY",
}

// ─── MISSIONS ────────────────────────────────────────────────────────────────
export enum MissionType {
  DUNGEON = "DUNGEON",
  COLLECT = "COLLECT",
  CONQUEST = "CONQUEST",
  EVENT = "EVENT",
}

export enum MissionStatus {
  AVAILABLE = "AVAILABLE",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

// ─── ÉLÉMENTS (système de combat) ────────────────────────────────────────────
export enum ElementType {
  PHYSICAL = "PHYSICAL",
  MAGICAL = "MAGICAL",
  HOLY = "HOLY",
  FIRE = "FIRE",
  NATURE = "NATURE",
}

// ─── PORTÉE MILITAIRE ────────────────────────────────────────────────────────
export enum AttackRange {
  MELEE = "MELEE",
  RANGED = "RANGED",
  MAGIC = "MAGIC",
}

// ─── GACHA ───────────────────────────────────────────────────────────────────
export enum GachaPoolType {
  CITIZENS = "CITIZENS",
  ADVENTURERS = "ADVENTURERS",
  MILITARY = "MILITARY",
}

// ─── BÂTIMENTS ───────────────────────────────────────────────────────────────
export enum BuildingType {
  // Faction Citoyens
  FARM = "FARM",
  FORGE = "FORGE",
  MARKET = "MARKET",
  THEATER = "THEATER",
  // Faction Aventuriers
  ADVENTURERS_GUILD = "ADVENTURERS_GUILD",
  // Faction Militaires
  BARRACKS = "BARRACKS",
  ARCHERY_RANGE = "ARCHERY_RANGE",
  ARMORY = "ARMORY",
  // Généraux
  TOWN_HALL = "TOWN_HALL",
  CASTLE = "CASTLE",
}

// ─── MENACES ─────────────────────────────────────────────────────────────────
export enum ThreatType {
  WAR = "WAR",
  MONSTER_WAVE = "MONSTER_WAVE",
  FAMINE = "FAMINE",
}

export enum ThreatLevel {
  NONE = 0,
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}

// ─── ÉVÉNEMENTS ──────────────────────────────────────────────────────────────
export enum GameEventType {
  NATURAL_DISASTER = "NATURAL_DISASTER",
  FIRE = "FIRE",
  EPIDEMIC = "EPIDEMIC",
  RAID = "RAID",
  TRADE_OPPORTUNITY = "TRADE_OPPORTUNITY",
  WANDERING_HERO = "WANDERING_HERO",
}

// ─── COMBAT (pour le BattleViewer futur) ─────────────────────────────────────
// TODO: BattleViewer - Ces enums seront utilisés dans BattleService.ts
export enum BattleActionType {
  ATTACK = "ATTACK",
  DEFEND = "DEFEND",
  SKILL = "SKILL",
  FLEE = "FLEE",
}

export enum BattleOutcome {
  VICTORY = "VICTORY",
  DEFEAT = "DEFEAT",
  RETREAT = "RETREAT",
}

// ─── POSITION MILITAIRE (pour l'Army Manager futur) ──────────────────────────
// TODO: ArmyManager - Utilisé dans les composants Military
export enum BattlePosition {
  FRONT_LINE = "FRONT_LINE",
  BACK_LINE = "BACK_LINE",
  SUPPORT = "SUPPORT",
}

// ─── MINI-JEU CITOYENS (pour le futur) ───────────────────────────────────────
// TODO: CitizenMiniGame - Utilisé dans les composants Citizens
export enum CitizenActivityType {
  FORGING = "FORGING",
  HARVESTING = "HARVESTING",
  TRADING = "TRADING",
  PERFORMING = "PERFORMING",
  BREWING = "BREWING",        // Tavernier
  HEALING = "HEALING",        // Apothicaire
  LEADING = "LEADING",        // Leader
}