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
  GOLD = "GOLD",
  FOOD = "FOOD",
  WOOD = "WOOD",
  STONE = "STONE",
  METAL = "METAL",
  POPULATION = "POPULATION",
  // Ressources d'énergie par faction
  MANDATE = "MANDATE",         // Citoyens
  QUEST_SCROLL = "QUEST_SCROLL", // Aventuriers
  WAR_ORDER = "WAR_ORDER",     // Militaires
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
  // Militaires
  SWORDSMAN = "SWORDSMAN",
  ARCHER = "ARCHER",
  HEAVY_KNIGHT = "HEAVY_KNIGHT",
  // Aventuriers
  SOLO_ADVENTURER = "SOLO_ADVENTURER",
  ADVENTURER_GROUP = "ADVENTURER_GROUP",
  // Citoyens
  FARMER = "FARMER",
  BLACKSMITH = "BLACKSMITH",
  MERCHANT = "MERCHANT",
  THEATER_TROUPE = "THEATER_TROUPE",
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
}