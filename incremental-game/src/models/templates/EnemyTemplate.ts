import {
  EnemyType,
  ElementType,
  DamageType,
} from '../../types/enums'

import { IEnemyStats, IEnemyTemplate } from '../../types/interfaces'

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
          id: `${EnemyType.GOBLIN_SHAMAN}-${crypto.randomUUID()}`,
          name: "Goblin Shaman",
          naturalWeakness: EnemyFactory.getNaturalWeakness(element),
          naturalResistance: EnemyFactory.getNaturalResistance(element),
          health: 80,
          maxHealth: 80,
          attackPower: 15,
          defense: 5,
          damageType: DamageType.MAGICAL
        }
        case EnemyType.GOBLIN_CHIEF:
          return {
            health: 150,
            maxHealth: 150,
            attackPower: 30,
            defense: 20,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.GIANT_SPIDER:
          return {
            health: 120,
            maxHealth: 120,
            attackPower: 25,
            defense: 15,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.TROLL:
          return {
            health: 200,
            maxHealth: 200,
            attackPower: 40,
            defense: 25,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.DARK_MAGE:
          return {
            health: 100,
            maxHealth: 100,
            attackPower: 50,
            defense: 10,
            damageType: DamageType.MAGICAL
          }
        case EnemyType.SKELETON_WARRIOR:
          return {
            health: 90,
            maxHealth: 90,
            attackPower: 15,
            defense: 5,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.DRAGON:
          return {
            health: 500,
            maxHealth: 500,
            attackPower: 80,
            defense: 50,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.LICH:
          return {
            health: 300,
            maxHealth: 300,
            attackPower: 60,
            defense: 30,
            damageType: DamageType.MAGICAL
          }
        case EnemyType.GHOST:
          return {
            health: 70,
            maxHealth: 70,
            attackPower: 20,
            defense: 0,
            damageType: DamageType.MAGICAL
          }
        case EnemyType.PHANTOM_KNIGHT:
          return {
            health: 110,
            maxHealth: 110,
            attackPower: 35,
            defense: 20,
            damageType: DamageType.PHYSICAL
          }
        case EnemyType.BANSHEE:
          return {
            health: 80,
            maxHealth: 80,
            attackPower: 25,
            defense: 5,
            damageType: DamageType.MAGICAL
          }
      default:
        throw new Error(`Unknown enemy type: ${type}`)
      }
  }
}