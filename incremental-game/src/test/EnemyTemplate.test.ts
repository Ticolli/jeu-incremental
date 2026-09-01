import { 
EnemyFactory
} from '../models/templates/EnemyTemplate'

import {
EnemyType,
ElementType,
DamageType
} from '../types/enums'

// EnemyFactory test
describe('EnemyFactory', () => {
  it('should create a GOBLIN with correct properties', () => {
  const enemy = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.FIRE)

  expect(enemy.id).toBe(EnemyType.GOBLIN)
  expect(enemy.name).toBe("Goblin")
  expect(enemy.elementType).toBe(ElementType.FIRE)
  expect(enemy.baseStats.damageType).toBe(DamageType.PHYSICAL)
  expect(enemy.baseStats.health).toBe(100)
})
it('should inject element type dynamically', () => {
  const goblinFire = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.FIRE)
  const goblinWater = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.WATER)

  expect(goblinFire.elementType).toBe(ElementType.FIRE)
  expect(goblinWater.elementType).toBe(ElementType.WATER)
})
it('should set correct natural weaknness based on element', () => {
  const goblinFire = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.FIRE)
  const goblinWater = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.WATER)
  const goblinNature = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.NATURE)

  expect(goblinFire.naturalWeakness).toContain(ElementType.WATER)
  expect(goblinWater.naturalWeakness).toContain(ElementType.NATURE)
  expect(goblinNature.naturalWeakness).toContain(ElementType.FIRE)
})
it('should set correct natural reistance based on element', () => {
  const goblinFire = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.FIRE)
  const goblinWater = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.WATER)
  const goblinNature = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.NATURE)
  const goblinLight = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.LIGHT)
  const goblinDark = EnemyFactory.createEnemy(EnemyType.GOBLIN, ElementType.DARK)

  expect(goblinFire.naturalResistance).toContain(ElementType.NATURE)
  expect(goblinWater.naturalResistance).toContain(ElementType.FIRE)
  expect(goblinNature.naturalResistance).toContain(ElementType.WATER)
  expect(goblinLight.naturalResistance).toContain(ElementType.DARK)
  expect(goblinDark.naturalResistance).toContain(ElementType.LIGHT)
})
})
