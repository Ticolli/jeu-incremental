import {
  EnemyType,
  ElementType,
  DamageType,
} from '../../types/enums'

import { IEnemyTemplate } from '../../types/interfaces'

export class EnemyFactory {
  static createEnemy(type: EnemyType, element: ElementType): IEnemyTemplate {
    switch (type) {
      case EnemyType.GOBLIN:
        return {
          id: EnemyType.GOBLIN,
          name: "Goblin",
          elementType: element,
          naturalWeakness: EnemyFactory.getNaturalWeakness(element),
          naturalResistance: EnemyFactory.getNaturalResistance(element),
          baseStats: {
          health: 100,
          maxHealth: 100,
          attackPower: 20,
          defense: 10,
          damageType: DamageType.PHYSICAL
        }
        }
      case EnemyType.GOBLIN_SHAMAN:
        return {
          id: EnemyType.GOBLIN_SHAMAN,
          name: "Goblin Shaman",
          elementType: element,
          naturalWeakness: EnemyFactory.getNaturalWeakness(element),
          naturalResistance: EnemyFactory.getNaturalResistance(element),
          baseStats: {
          health: 80,
          maxHealth: 80,
          attackPower: 15,
          defense: 5,
          damageType: DamageType.MAGICAL
          }
        }
        case EnemyType.GOBLIN_CHIEF:
          return {
            id: EnemyType.GOBLIN_CHIEF,
            name: "Goblin Chief",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 150,
            maxHealth: 150,
            attackPower: 30,
            defense: 20,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.GIANT_SPIDER:
          return {
            id: EnemyType.GIANT_SPIDER,
            name: "Giant Spider",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 120,
            maxHealth: 120,
            attackPower: 25,
            defense: 15,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.TROLL:
          return {
            id: EnemyType.TROLL,
            name: "Troll",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 200,
            maxHealth: 200,
            attackPower: 40,
            defense: 25,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.DARK_MAGE:
          return {
            id: EnemyType.DARK_MAGE,
            name: "Dark Mage",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 100,
            maxHealth: 100,
            attackPower: 50,
            defense: 10,
            damageType: DamageType.MAGICAL
            }
          }
        case EnemyType.SKELETON_WARRIOR:
          return {
            id: EnemyType.SKELETON_WARRIOR,
            name: "Skeleton Warrior",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 90,
            maxHealth: 90,
            attackPower: 15,
            defense: 5,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.DRAGON:
          return {
            id: EnemyType.DRAGON,
            name: "Dragon",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 500,
            maxHealth: 500,
            attackPower: 80,
            defense: 50,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.LICH:
          return {
            id: EnemyType.LICH,
            name: "Lich",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 300,
            maxHealth: 300,
            attackPower: 60,
            defense: 30,
            damageType: DamageType.MAGICAL
            }
          }
        case EnemyType.GHOST:
          return {
            id: EnemyType.GHOST,
            name: "Ghost",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 70,
            maxHealth: 70,
            attackPower: 20,
            defense: 0,
            damageType: DamageType.MAGICAL
            }
          }
        case EnemyType.PHANTOM_KNIGHT:
          return {
            id: EnemyType.PHANTOM_KNIGHT,
            name: "Phantom Knight",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 110,
            maxHealth: 110,
            attackPower: 35,
            defense: 20,
            damageType: DamageType.PHYSICAL
            }
          }
        case EnemyType.BANSHEE:
          return {
            id: EnemyType.BANSHEE,
            name: "Banshee",
            elementType: element,
            naturalWeakness: EnemyFactory.getNaturalWeakness(element),
            naturalResistance: EnemyFactory.getNaturalResistance(element),
            baseStats: {
            health: 80,
            maxHealth: 80,
            attackPower: 25,
            defense: 5,
            damageType: DamageType.MAGICAL
            }
          }
      default:
        throw new Error(`Unknown enemy type: ${type}`)
      }
  }

  private static getNaturalWeakness(element: ElementType): ElementType[] {
    switch (element) {
      case ElementType.FIRE:
        return [ElementType.WATER]
      case ElementType.WATER:
        return [ElementType.NATURE]
      case ElementType.NATURE:
        return [ElementType.FIRE]
      case ElementType.LIGHT:
        return [ElementType.DARK]
      case ElementType.DARK:
        return [ElementType.LIGHT]
      default:
        throw new Error(`Unknown element type: ${element}`)
    }
  }

  private static getNaturalResistance(element: ElementType): ElementType[] {
    switch (element) {
      case ElementType.FIRE:
        return [ElementType.NATURE]
      case ElementType.WATER:
        return [ElementType.FIRE]
      case ElementType.NATURE:
        return [ElementType.WATER]
      case ElementType.LIGHT:
        return [ElementType.DARK]
      case ElementType.DARK:
        return [ElementType.LIGHT]
      default:
        throw new Error(`Unknown element type: ${element}`)
    }
  }
}