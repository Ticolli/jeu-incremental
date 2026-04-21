# Incremental Kingdom 🏰

Jeu incrémental idle médiéval-fantaisie développé en React + TypeScript + Vite.
Projet portfolio conçu pour pratiquer les design patterns et l'architecture logicielle professionnelle.

## Stack

- **Frontend** : React 19, TypeScript 6, Vite 8
- **Qualité** : ESLint, Prettier
- **Outils** : Git, GitHub Desktop, VS Code

## Concept

Gérez un territoire qui évolue d'un simple hameau jusqu'à un empire légendaire.
Trois factions à développer en parallèle, chacune avec ses missions, ses unités et son arbre de talents.

| Faction     | Rôle                                | Ressource énergie |
| ----------- | ----------------------------------- | ----------------- |
| Citoyens    | Production passive de ressources    | Mandat            |
| Aventuriers | Exploration de donjons et collectes | Rouleau de quête  |
| Militaires  | Conquêtes et défense du territoire  | Ordre de guerre   |

## Architecture

```
src/
├── types/
│   ├── enums.ts          → Énumérations du domaine
│   ├── interfaces.ts     → Contrats de toutes les entités
│   └── events.ts         → Événements du pattern Observer
├── store/
│   ├── GameStore.ts      → Singleton — état global du jeu + EventBus
│   └── GameLoop.ts       → Singleton — boucle de jeu (setInterval)
├── constants/
│   ├── tiers.ts          → Configuration des 8 tiers de progression
│   └── elements.ts       → Tables de modificateurs élémentaires
├── utils/
│   └── scaling.ts        → Fonctions pures de calcul (stats, production, affinité)
├── models/
│   ├── templates/        → Blueprints fixes (bâtiments, donjons, ennemis)
│   └── entities/         → Classes des entités du jeu
├── services/
│   ├── production/       → Calcul de la production passive
│   ├── mission/          → Cycle de vie des missions
│   └── battle/           → Résolution des combats
└── components/
    ├── ui/               → Composants génériques
    ├── faction/          → Interfaces par faction
    ├── battle/           → Battle viewer tour par tour
    ├── citizens/         → Mini-jeu de rythme citoyens
    └── military/         → Army manager front/back line
```

## Design patterns implémentés

| Pattern             | Où                         | Rôle                                                    |
| ------------------- | -------------------------- | ------------------------------------------------------- |
| **Singleton**       | `GameStore`,`GameLoop`     | Une seule instance de l'état et de la boucle de jeu     |
| **Observer**        | `EventBus`dans `GameStore` | Découplage entre services via événements typés          |
| **Factory**         | `EnemyFactory`             | Création d'ennemis à partir d'un type                   |
| **Strategy**        | `ProductionService`        | Chaque bâtiment a sa propre formule de production       |
| **Template Method** | `calculateUnitStats`       | Même squelette de calcul, stats différentes par faction |
| **Composite**       | `TalentTree`               | Arbre de nœuds débloquables imbriqués                   |
| **Command**         | `MissionService`           | Missions lançables, historisables (futur)               |
| **State**           | `SettlementTier`           | Comportement du jeu selon le tier (futur)               |

## Lancer le projet

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Vérifier les types TypeScript
npx tsc --noEmit

# Linter
npm run lint

# Build production
npm run build
```

## Progression du jeu

| Tier | Nom               | Population max | Déblocage            |
| ---- | ----------------- | -------------- | -------------------- |
| 1    | Hameau            | 5              | Départ               |
| 2    | Village           | 15             | Or, Bois, Nourriture |
| 3    | Bourg             | 35             | + Pierre             |
| 4    | Cité              | 65             | + Métal              |
| 5    | Capitale          | 110            | Or, Pierre, Métal    |
| 6    | Royaume           | 160            | + Gloire             |
| 7    | Empire            | 230            | + Influence          |
| 8    | Empire Légendaire | 300            | + Gemme magique      |

## Système de combat

**Types de dégâts** : Physique · Magique

**Éléments** : Feu → Nature → Eau → Feu · Lumière ↔ Ténèbres

**Rareté des unités** (système gacha avec pitié) :

| Rareté | Taux | Couleur     |
| ------ | ---- | ----------- |
| F      | 40%  | Gris        |
| E      | 25%  | Blanc       |
| D      | 15%  | Vert        |
| C      | 10%  | Bleu        |
| B      | 5%   | Violet      |
| A      | 3%   | Orange      |
| S      | 1.5% | Rouge       |
| SS     | 0.4% | Or          |
| SSS    | 0.1% | Arc-en-ciel |

## Roadmap

- [x] Types, interfaces et enums
- [x] GameStore (Singleton + EventBus)
- [x] GameLoop (boucle passive)
- [x] Système de scaling (tiers, stats, affinité, production)
- [x] Templates de bâtiments
- [ ] Templates d'ennemis et donjons (Factory pattern)
- [ ] ProductionService (génération passive)
- [ ] MissionService (cycle de vie des missions)
- [ ] Système de menaces
- [ ] Arbre de talents
- [ ] Système gacha
- [ ] Interface utilisateur React
- [ ] Battle viewer tour par tour
- [ ] Army manager militaire
- [ ] Mini-jeu de rythme citoyens
- [ ] Sauvegarde et production offline

## Ce que je travaille

- Architecture logicielle et design patterns
- TypeScript avancé (generics, union types, type guards)
- React avec état complexe
- Séparation des responsabilités (services, store, composants)
- Game design et équilibrage
