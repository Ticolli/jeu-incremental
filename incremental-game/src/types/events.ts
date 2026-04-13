// types/events.ts
//
// ═══════════════════════════════════════════════════════════════════════════
// PATTERN OBSERVER — Rôle de ce fichier
// ═══════════════════════════════════════════════════════════════════════════
//
// Ce fichier définit les MESSAGES qui circulent entre les parties du jeu.
// C'est le "contrat" de communication du pattern Observer :
//
//   OBSERVABLE  →  émet un GameEvent typé  →  EventBus  →  notifie les OBSERVERS
//
// Sans ce pattern, le code ressemblerait à ça (couplage fort) :
//
//   missionService.complete() {
//     gameStore.addResources(rewards)       // MissionService connaît GameStore
//     uiComponent.showNotification(...)     // MissionService connaît l'UI
//     gameLoop.checkTierUp()                // MissionService connaît GameLoop
//   }
//
// Avec le pattern Observer (couplage faible) :
//
//   missionService.complete() {
//     eventBus.emit("MISSION_COMPLETED", { rewards })  // c'est tout
//     // MissionService ne sait pas qui écoute, ni combien, ni ce qu'ils font
//   }
// ═══════════════════════════════════════════════════════════════════════════

// types/events.ts
import type { IResourceCost, IBattleResult } from "./interfaces"
import type {
  ResourceType,
  MissionType,
  GameEventType,
  FactionType,
  SettlementTier,
} from "./enums"

// ─── ÉVÉNEMENTS RESSOURCES ───────────────────────────────────────────────────
// OBSERVABLE  : ProductionService, MissionService, BuildingService
// OBSERVERS   : GameStore, UIComponent, GameLoop
export type ResourceUpdatedEvent = {
  name: "RESOURCE_UPDATED"
  payload: { type: ResourceType; amount: number; newTotal: number }
}

export type ResourceDepletedEvent = {
  name: "RESOURCE_DEPLETED"
  payload: { type: ResourceType }
}

// ─── ÉVÉNEMENTS SETTLEMENT ───────────────────────────────────────────────────
// OBSERVABLE  : GameLoop
// OBSERVERS   : BuildingService, FactionService, UIComponent, EventService
export type SettlementTierUpEvent = {
  name: "SETTLEMENT_TIER_UP"
  payload: { previousTier: SettlementTier; newTier: SettlementTier }
}

export type BuildingUnlockedEvent = {
  name: "BUILDING_UNLOCKED"
  payload: { buildingId: string; factionType: FactionType }
}

export type BuildingUpgradedEvent = {
  name: "BUILDING_UPGRADED"
  payload: { buildingId: string; newLevel: number }
}

// ─── ÉVÉNEMENTS MISSIONS ─────────────────────────────────────────────────────
// OBSERVABLE  : MissionService
// OBSERVERS   : GameStore, UIComponent, GameLoop, UnitService, EnergyService
export type MissionStartedEvent = {
  name: "MISSION_STARTED"
  payload: { missionId: string; type: MissionType; unitIds: string[] }
}

export type MissionCompletedEvent = {
  name: "MISSION_COMPLETED"
  payload: { missionId: string; rewards: IResourceCost[] }
}

export type MissionFailedEvent = {
  name: "MISSION_FAILED"
  payload: { missionId: string; casualties: string[] }
}

// ─── ÉVÉNEMENTS UNITÉS ───────────────────────────────────────────────────────
// OBSERVABLE  : FactionService, MissionService
// OBSERVERS   : GameStore, BuildingService, UIComponent
export type UnitRecruitedEvent = {
  name: "UNIT_RECRUITED"
  payload: { unitId: string; factionType: FactionType }
}

export type UnitDiedEvent = {
  name: "UNIT_DIED"
  payload: { unitId: string; missionId: string }
}

export type UnitLeveledUpEvent = {
  name: "UNIT_LEVELED_UP"
  payload: { unitId: string; newLevel: number }
}

// ─── ÉVÉNEMENTS TALENT TREE ──────────────────────────────────────────────────
// OBSERVABLE  : TalentService
// OBSERVERS   : GameStore, ProductionService, UnitService, UIComponent
export type TalentUnlockedEvent = {
  name: "TALENT_UNLOCKED"
  payload: { nodeId: string; factionType: FactionType }
}

// ─── ÉVÉNEMENTS DU MONDE ─────────────────────────────────────────────────────
// OBSERVABLE  : GameLoop
// OBSERVERS   : UIComponent, ProductionService, MissionService, GameStore
export type WorldEventTriggeredEvent = {
  name: "WORLD_EVENT_TRIGGERED"
  payload: { eventId: string; type: GameEventType; duration: number }
}

export type WorldEventResolvedEvent = {
  name: "WORLD_EVENT_RESOLVED"
  payload: { eventId: string; penalties: IResourceCost[] }
}

// ─── ÉVÉNEMENTS COMBAT ───────────────────────────────────────────────────────
// TODO: BattleViewer - Ces événements seront émis par BattleService.ts
// OBSERVABLE  : BattleService
// OBSERVERS   : UIComponent, GameStore, BattleLog, MissionService, UnitService
export type BattleStartedEvent = {
  name: "BATTLE_STARTED"
  payload: { missionId: string; unitIds: string[]; dungeonTemplateId: string }
}

export type BattleTurnResolvedEvent = {
  name: "BATTLE_TURN_RESOLVED"
  payload: { missionId: string; turn: number; summary: string }
}

export type BattleEndedEvent = {
  name: "BATTLE_ENDED"
  payload: { missionId: string; result: IBattleResult }
}

// ─── UNION TYPE ───────────────────────────────────────────────────────────────
// Liste complète de tous les événements possibles.
// L'EventBus n'accepte que ces événements — toute faute de frappe
// sera une erreur TypeScript immédiate.
export type AllGameEvents =
  | ResourceUpdatedEvent
  | ResourceDepletedEvent
  | SettlementTierUpEvent
  | BuildingUnlockedEvent
  | BuildingUpgradedEvent
  | MissionStartedEvent
  | MissionCompletedEvent
  | MissionFailedEvent
  | UnitRecruitedEvent
  | UnitDiedEvent
  | UnitLeveledUpEvent
  | TalentUnlockedEvent
  | WorldEventTriggeredEvent
  | WorldEventResolvedEvent
  | BattleStartedEvent
  | BattleTurnResolvedEvent
  | BattleEndedEvent

// Extrait automatiquement le payload d'un événement par son nom
// Exemple : EventPayload<"MISSION_COMPLETED"> = { missionId, rewards }
export type EventPayload<T extends AllGameEvents["name"]> = Extract<AllGameEvents, { name: T }>["payload"]