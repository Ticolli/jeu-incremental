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

// ─── RESOURCES ───────────────────────────────────────────────────────────────
export enum ResourceType {
  // Base resources
  GOLD = "GOLD",
  FOOD = "FOOD",
  WOOD = "WOOD",
  STONE = "STONE",
  METAL = "METAL",
  POPULATION = "POPULATION",
  // Faction energy resources
  MANDATE = "MANDATE",
  QUEST_SCROLL = "QUEST_SCROLL",
  WAR_ORDER = "WAR_ORDER",
  // Rare resources
  MAGIC_GEM = "MAGIC_GEM",
  GLORY = "GLORY",
  KNOWLEDGE = "KNOWLEDGE",
  INFLUENCE = "INFLUENCE",
  POTION = "POTION",
}

// ─── UNITS ───────────────────────────────────────────────────────────────────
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
  // Adventurers
  WARRIOR = "WARRIOR",
  MAGE = "MAGE",
  ROGUE = "ROGUE",
  TANK = "TANK",
  PRIEST = "PRIEST",
  ARCHER = "ARCHER",
  // Military
  KNIGHT_ORDER = "KNIGHT_ORDER",
  MAGE_ORDER = "MAGE_ORDER",
  COMBAT_PRIEST = "COMBAT_PRIEST",
  ARCHER_UNIT = "ARCHER_UNIT",
  COMMANDER = "COMMANDER",
  // Citizens
  LEADER = "LEADER",
  FARMER = "FARMER",
  BLACKSMITH = "BLACKSMITH",
  ARTIST = "ARTIST",
  INNKEEPER = "INNKEEPER",
  APOTHECARY = "APOTHECARY",
}

// ─── ENEMY TYPES ─────────────────────────────────────────────────────────────
export enum EnemyType {
  // Dungeon — Haunted Manor
  GHOST = "GHOST",
  PHANTOM_KNIGHT = "PHANTOM_KNIGHT",
  BANSHEE = "BANSHEE",
  // Dungeon — Goblin Cave
  GOBLIN = "GOBLIN",
  GOBLIN_SHAMAN = "GOBLIN_SHAMAN",
  GOBLIN_CHIEF = "GOBLIN_CHIEF",
  // Dungeon — Dark Forest
  GIANT_SPIDER = "GIANT_SPIDER",
  TROLL = "TROLL",
  // Dungeon — Dark Tower
  DARK_MAGE = "DARK_MAGE",
  SKELETON_WARRIOR = "SKELETON_WARRIOR",
  // Boss
  DRAGON = "DRAGON",
  LICH = "LICH",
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

// ─── MISSION DIFFICULTY ───────────────────────────────────────────────────
export enum MissionDifficulty {
  EASY = "EASY",
  NORMAL = "NORMAL",
  HARD = "HARD",
  ELITE = "ELITE",
  LEGENDARY = "LEGENDARY",
}

// ─── SKILLS ─────────────────────────────────────────────────────────────────
export enum SkillType {
  PASSIVE = "PASSIVE",
  ACTIVE = "ACTIVE",
  TRIGGERED = "TRIGGERED",
  AURA = "AURA",
}

export enum SkillTarget {
  SELF = "SELF",
  ALLY = "ALLY",
  ALL_ALLIES = "ALL_ALLIES",
  ENEMY = "ENEMY",
  ALL_ENEMIES = "ALL_ENEMIES",
}


// ─── ELEMENTS (combat system) ─────────────────────────────────────────────────
export enum DamageType {
  PHYSICAL = "PHYSICAL",
  MAGICAL = "MAGICAL",
}

export enum ElementType {
  FIRE = "FIRE",
  WATER = "WATER",
  NATURE = "NATURE",
  LIGHT = "LIGHT",
  DARK = "DARK",
  NONE = "NONE",
}

// ─── MILITARY RANGE ───────────────────────────────────────────────────────────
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

// ─── BUILDINGS ───────────────────────────────────────────────────────────────
export enum BuildingType {
  // Citizens faction
  FARM = "FARM",
  FORGE = "FORGE",
  MARKET = "MARKET",
  THEATER = "THEATER",
  TAVERN = "TAVERN",
  APOTHECARY = "APOTHECARY",
  // Adventurers faction
  ADVENTURERS_GUILD = "ADVENTURERS_GUILD",
  // Military faction
  BARRACKS = "BARRACKS",
  ARCHERY_RANGE = "ARCHERY_RANGE",
  ARMORY = "ARMORY",
  // General
  TOWN_HALL = "TOWN_HALL",
  CASTLE = "CASTLE",
}

// ─── THREATS ─────────────────────────────────────────────────────────────────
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

// ─── GAME EVENTS ─────────────────────────────────────────────────────────────
export enum GameEventType {
  NATURAL_DISASTER = "NATURAL_DISASTER",
  FIRE = "FIRE",
  EPIDEMIC = "EPIDEMIC",
  RAID = "RAID",
  TRADE_OPPORTUNITY = "TRADE_OPPORTUNITY",
  WANDERING_HERO = "WANDERING_HERO",
}

// ─── COMBAT (for future BattleViewer) ────────────────────────────────────────
// TODO: BattleViewer - These enums will be used in BattleService.ts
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

// ─── MILITARY POSITION (for future Army Manager) ──────────────────────────────
// TODO: ArmyManager - Used in Military components
export enum BattlePosition {
  FRONT_LINE = "FRONT_LINE",
  BACK_LINE = "BACK_LINE",
  SUPPORT = "SUPPORT",
}

// ─── CITIZEN MINI-GAME (for the future) ───────────────────────────────────────
// TODO: CitizenMiniGame - Used in Citizens components
export enum CitizenActivityType {
  FORGING = "FORGING",
  HARVESTING = "HARVESTING",
  TRADING = "TRADING",
  PERFORMING = "PERFORMING",
  BREWING = "BREWING",        // Innkeeper
  HEALING = "HEALING",        // Apothecary
  LEADING = "LEADING",        // Leader
}