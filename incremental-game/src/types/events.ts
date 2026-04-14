// types/events.ts
//
// ═══════════════════════════════════════════════════════════════════════════
// OBSERVER PATTERN — Purpose of this file
// ═══════════════════════════════════════════════════════════════════════════
//
// This file defines the MESSAGES that circulate between game parts.
// This is the communication contract of the Observer pattern :
//
//   OBSERVABLE  →  emits a typed GameEvent  →  EventBus  →  notifies OBSERVERS
//
// Without this pattern, code would look like this (tight coupling) :
//
//   missionService.complete() {
//     gameStore.addResources(rewards)       // MissionService knows GameStore
//     uiComponent.showNotification(...)     // MissionService knows UIComponent
//     gameLoop.checkTierUp()                // MissionService knows GameLoop
//   }
//
// With the Observer pattern (loose coupling) :
//
//   missionService.complete() {
//     eventBus.emit("MISSION_COMPLETED", { rewards })  // that's it
//     // MissionService doesn't know who listens, how many, or what they do
//   }
// ═══════════════════════════════════════════════════════════════════════════

import type { IResourceCost, IBattleResult } from "./interfaces"
import type {
  ResourceType,
  MissionType,
  GameEventType,
  FactionType,
  SettlementTier,
} from "./enums"

// ─── RESOURCE EVENTS ─────────────────────────────────────────────────────────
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

// ─── SETTLEMENT EVENTS ───────────────────────────────────────────────────────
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

// ─── MISSION EVENTS ──────────────────────────────────────────────────────────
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

// ─── UNIT EVENTS ─────────────────────────────────────────────────────────────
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

// ─── ADVENTURER GROUP EVENTS ──────────────────────────────────────────────────
// OBSERVABLE  : MissionService, FactionService (when player modifies a group)
// OBSERVERS   : AffinityService → recalculates group affinity
//               GameStore → updates IAdventurerGroup
//               UIComponent → refreshes group display
// TODO: AffinityService - Implement the service that listens to this event
export type GroupMemberChangedEvent = {
  name: "GROUP_MEMBER_CHANGED"
  payload: {
    groupId: string
    unitId: string
    isLeaving: boolean      // true = leaving, false = joining
  }
}

export type GroupAffinityUpdatedEvent = {
  name: "GROUP_AFFINITY_UPDATED"
  payload: {
    groupId: string
    previousAffinity: number
    newAffinity: number
    affinityBonus: number   // recalculated bonus
  }
}

// ─── TALENT TREE EVENTS ───────────────────────────────────────────────────────
// OBSERVABLE  : TalentService
// OBSERVERS   : GameStore, ProductionService, UnitService, UIComponent
export type TalentUnlockedEvent = {
  name: "TALENT_UNLOCKED"
  payload: { nodeId: string; factionType: FactionType }
}

// ─── WORLD EVENTS ────────────────────────────────────────────────────────────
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

// ─── BATTLE EVENTS ───────────────────────────────────────────────────────────
// TODO: BattleViewer - These events will be emitted by BattleService.ts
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
// Complete list of all possible events.
// The EventBus only accepts these events — any typo will be
// an immediate TypeScript error.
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
  | GroupMemberChangedEvent
  | GroupAffinityUpdatedEvent
  | TalentUnlockedEvent
  | WorldEventTriggeredEvent
  | WorldEventResolvedEvent
  | BattleStartedEvent
  | BattleTurnResolvedEvent
  | BattleEndedEvent

// Utility type — automatically extracts the payload of an event by its name
// Example : EventPayload<"MISSION_COMPLETED"> = { missionId, rewards }
export type EventPayload<T extends AllGameEvents["name"]> = Extract<AllGameEvents, { name: T }>["payload"]