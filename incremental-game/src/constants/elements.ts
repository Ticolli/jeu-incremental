// constants/elements.ts
import { ElementType, DamageType } from "../types/enums"

// ─── ELEMENT MODIFIERS ───────────────────────────────────────────────────────
// Cycle : FIRE → NATURE → WATER → FIRE
//         LIGHT → DARK → LIGHT
// Attacker (row) vs Defender (column)
// 1.5 = strong against | 0.75 = weak against | 1 = neutral
export const ELEMENT_MODIFIERS: Record<ElementType, Record<ElementType, number>> = {
  [ElementType.FIRE]: {
    [ElementType.FIRE]:   1,     // neutral vs itself
    [ElementType.WATER]:  0.75,  // weak — water extinguishes fire
    [ElementType.NATURE]: 1.5,   // strong — fire burns plants
    [ElementType.LIGHT]:  1,     // neutral
    [ElementType.DARK]:   1,     // neutral
    [ElementType.NONE]:   1,     // neutral
  },
  [ElementType.WATER]: {
    [ElementType.FIRE]:   1.5,   // strong — water extinguishes fire
    [ElementType.WATER]:  1,     // neutral vs itself
    [ElementType.NATURE]: 0.75,  // weak — plants absorb water
    [ElementType.LIGHT]:  1,     // neutral
    [ElementType.DARK]:   1,     // neutral
    [ElementType.NONE]:   1,     // neutral
  },
  [ElementType.NATURE]: {
    [ElementType.FIRE]:   0.75,  // weak — fire burns plants
    [ElementType.WATER]:  1.5,   // strong — plants absorb water
    [ElementType.NATURE]: 1,     // neutral vs itself
    [ElementType.LIGHT]:  1,     // neutral
    [ElementType.DARK]:   1,     // neutral
    [ElementType.NONE]:   1,     // neutral
  },
  [ElementType.LIGHT]: {
    [ElementType.FIRE]:   1,     // neutral
    [ElementType.WATER]:  1,     // neutral
    [ElementType.NATURE]: 1,     // neutral
    [ElementType.LIGHT]:  1,     // neutral vs itself
    [ElementType.DARK]:   1.5,   // strong — light banishes darkness
    [ElementType.NONE]:   1,     // neutral
  },
  [ElementType.DARK]: {
    [ElementType.FIRE]:   1,     // neutral
    [ElementType.WATER]:  1,     // neutral
    [ElementType.NATURE]: 1,     // neutral
    [ElementType.LIGHT]:  1.5,   // strong — darkness corrupts light
    [ElementType.DARK]:   1,     // neutral vs itself
    [ElementType.NONE]:   1,     // neutral
  },
  [ElementType.NONE]: {
    [ElementType.FIRE]:   1,     // neutral
    [ElementType.WATER]:  1,     // neutral
    [ElementType.NATURE]: 1,     // neutral
    [ElementType.LIGHT]:  1,     // neutral
    [ElementType.DARK]:   1,     // neutral
    [ElementType.NONE]:   1,     // neutral vs itself
  },
}

// ─── DAMAGE TYPE MODIFIERS ───────────────────────────────────────────────────
// PHYSICAL → strong vs MAGICAL (interruption)
// MAGICAL → strong vs HOLY (corruption)
// HOLY → strong vs PHYSICAL (divine protection)
export const DAMAGE_TYPE_MODIFIERS: Record<DamageType, Record<DamageType, number>> = {
  [DamageType.PHYSICAL]: {
    [DamageType.PHYSICAL]: 1,     // neutral vs itself
    [DamageType.MAGICAL]:  1.5,   // strong — physical interrupts magic
  },
  [DamageType.MAGICAL]: {
    [DamageType.PHYSICAL]: 0.75,  // weak — physical interrupts magic
    [DamageType.MAGICAL]:  1,     // neutral vs itself
  },
}

// ─── UTILITY ─────────────────────────────────────────────────────────────────
// Combined modifier — applies both element and damage type
export function getCombinedModifier(
  attackerElement: ElementType,
  defenderElement: ElementType,
  attackerDamageType: DamageType,
  defenderDamageType: DamageType,
): number {
  const elementMod = ELEMENT_MODIFIERS[attackerElement][defenderElement]
  const damageTypeMod = DAMAGE_TYPE_MODIFIERS[attackerDamageType][defenderDamageType]
  return elementMod * damageTypeMod
}