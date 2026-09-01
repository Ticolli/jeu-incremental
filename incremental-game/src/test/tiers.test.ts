import{ getNextTier, meetsPopulationRequirement, getTierUnlockCost} from '../constants/tiers';
import { ResourceType, SettlementTier } from "../types/enums"


// ─── Next Tier ────────────────────────────────────────────────────────────────────
describe('getNextTier', () => {
    it('should return the next tier for 1st Tier', () => {
        const currentTier: SettlementTier = SettlementTier.HAMLET;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.VILLAGE);
    })
    it('should return the next tier for 2nd Tier', () => {
        const currentTier: SettlementTier = SettlementTier.VILLAGE;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.TOWN);
    })
    it('should return the next tier for 3rd Tier', () => {
        const currentTier: SettlementTier = SettlementTier.TOWN;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.CITY);
    })
    it('should return the next tier for 4th Tier', () => {
        const currentTier: SettlementTier = SettlementTier.CITY;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.CAPITAL);
    })
    it('should return the next tier for 5th Tier', () => {
        const currentTier: SettlementTier = SettlementTier.CAPITAL;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.KINGDOM);
    })
    it('should return the next tier for 6th Tier', () => {
        const currentTier: SettlementTier = SettlementTier.KINGDOM;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.EMPIRE);
    })
    it('should return the next tier for 7th Tier', () => {
        const currentTier: SettlementTier = SettlementTier.EMPIRE;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBe(SettlementTier.LEGENDARY_EMPIRE);
    })
    it('should return null for 8th Tier', () => {
        const currentTier: SettlementTier = SettlementTier.LEGENDARY_EMPIRE;
        const nextTier = getNextTier(currentTier);
        expect(nextTier).toBeNull();
    })
}) 

// ─── Population Requirement ────────────────────────────────────────────────────────
describe('meetsPopulationRequirement', () => {
    describe('should return true', () => {
        it('should return true if population meets requirement for next tier (HAMLET => VILLAGE)', () => {
            const currentTier: SettlementTier = SettlementTier.HAMLET;
            const population = 5;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (VILLAGE => TOWN)', () => {
            const currentTier: SettlementTier = SettlementTier.VILLAGE;
            const population = 12;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (TOWN => CITY)', () => {
            const currentTier: SettlementTier = SettlementTier.TOWN;
            const population = 30;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (CITY => CAPITAL)', () => {
            const currentTier: SettlementTier = SettlementTier.CITY;
            const population = 60;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (CAPITAL => KINGDOM)', () => {
            const currentTier: SettlementTier = SettlementTier.CAPITAL;
            const population = 100;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (KINGDOM => EMPIRE)', () => {
            const currentTier: SettlementTier = SettlementTier.KINGDOM;
            const population = 150;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
        it('should return true if population meets requirement for next tier (EMPIRE => LEGENDARY_EMPIRE)', () => {
            const currentTier: SettlementTier = SettlementTier.EMPIRE;
            const population = 220;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(true);
        })
    })
    describe('should return false', () => {
        it('should return false if population does not meet requirement for next tier (HAMLET => VILLAGE)', () => {
            const currentTier: SettlementTier = SettlementTier.HAMLET;
            const population = 3;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (VILLAGE => TOWN)', () => {
            const currentTier: SettlementTier = SettlementTier.VILLAGE;
            const population = 11;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (TOWN => CITY)', () => {
            const currentTier: SettlementTier = SettlementTier.TOWN;
            const population = 29;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (CITY => CAPITAL)', () => {
            const currentTier: SettlementTier = SettlementTier.CITY;
            const population = 59;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (CAPITAL => KINGDOM)', () => {
            const currentTier: SettlementTier = SettlementTier.CAPITAL;
            const population = 99;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (KINGDOM => EMPIRE)', () => {
            const currentTier: SettlementTier = SettlementTier.KINGDOM;
            const population = 149;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if population does not meet requirement for next tier (EMPIRE => LEGENDARY_EMPIRE)', () => {
            const currentTier: SettlementTier = SettlementTier.EMPIRE;
            const population = 219;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
        it('should return false if already at max tier', () => {
            const currentTier: SettlementTier = SettlementTier.LEGENDARY_EMPIRE;
            const population = 300;
            const meetsRequirement = meetsPopulationRequirement(currentTier, population);
            expect(meetsRequirement).toBe(false);
        })
    })
})

describe('getTierUnlockCost', () => {
    it('should return empty array for HAMLET', () => {
        expect(getTierUnlockCost(SettlementTier.HAMLET)).toEqual([])
    })

    it('should return correct costs for VILLAGE', () => {
        const costs = getTierUnlockCost(SettlementTier.VILLAGE)
        expect(costs).toContainEqual({ type: ResourceType.GOLD, amount: 125000 })
        expect(costs).toContainEqual({ type: ResourceType.WOOD, amount: 100000 })
        expect(costs).toContainEqual({ type: ResourceType.FOOD, amount: 75000 })
    })

    it('should cost more at higher tiers', () => {
        const villageCost = getTierUnlockCost(SettlementTier.VILLAGE)
        const townCost = getTierUnlockCost(SettlementTier.TOWN)
        const villageGold = villageCost.find(cost  => cost .type === ResourceType.GOLD)!.amount
        const townGold = townCost.find(cost => cost .type === ResourceType.GOLD)!.amount
        expect(townGold).toBeGreaterThan(villageGold)
    })
})