import type { 
    ISettlement, 
    IUnit, 
    IFaction,
    IBuilding,
    IMission 
} from "../types/interfaces"

export class GameStore {
    private static instance: GameStore
    private _settlement : ISettlement | null = null
    private _units : IUnit[]
    private _factions : IFaction[]
    private _buildings : IBuilding[]
    private _missions : IMission[]
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    private listeners: Record<string, Function[]> = {}

    private constructor() {
        this._settlement = null
        this._units = []
        this._factions = [] 
        this._buildings = []
        this._missions = []
    }

    set settlement(value: ISettlement | null ){
        this._settlement = value
    }
    get settlement(): ISettlement | null{
        return this._settlement
    }

     set units(value: IUnit[] ){
        this._units = value
    }
    get units(): IUnit[]{
        return this._units
    }

     set factions(value: IFaction[] ){
        this._factions = value
    }
    get factions(): IFaction[]{
        return this._factions
    }

     set buildings(value: IBuilding[] ){
        this._buildings = value
    }
    get buildings(): IBuilding[]{
        return this._buildings
    }

     set missions(value: IMission[] ){
        this._missions = value
    }
    get missions(): IMission[]{
        return this._missions
    }

    // S'abonner à un événement
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    on(eventName: string, callback: Function): void {
        if(!this.listeners[eventName]){
            this.listeners[eventName] = []
        }
        this.listeners[eventName].push(callback)
    }

    emit(eventName: string, payload: unknown): void {
    // On appelle toutes les fonctions abonnées à cet événement
    const callbacks = this.listeners[eventName] ?? []
    callbacks.forEach(callback => callback(payload))
    }

    // Se désabonner d'un événement
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    off(eventName: string, callback: Function): void {
    this.listeners[eventName] = 
      (this.listeners[eventName] ?? []).filter(cb => cb !== callback)
  }
    static getInstance(): GameStore {
        if (!GameStore.instance) {
            GameStore.instance = new GameStore()
        }
        return GameStore.instance
    }


}