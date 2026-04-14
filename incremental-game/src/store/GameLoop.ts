//import { GameStore } from "./GameStore"
//Todo: GameLoop - Récupérer GameStore et calculer la production passive

export class GameLoop {
    private static instance: GameLoop
    private _isRunning: boolean
    private _interval: number | null

    private constructor() {
        this._isRunning = false
        this._interval = null
    }

    set isRunning(value: boolean) {
        this._isRunning = value
    }
    get isRunning(): boolean {
        return this._isRunning
    }

    set interval(value: number | null) {
        this._interval = value
    }

    get interval(): number | null {
        return this._interval
    }

    private tick() {
        //const gameStore = GameStore.getInstance()
        // // TODO: GameLoop - Récupérer GameStore et calculer la production passive
        console.log("Tick!")
    }   

    public start() {
        if (this._isRunning) return        // si déjà lancé, on ne fait rien

        this._isRunning = true
        this._interval = window.setInterval(() => {
            this.tick()
        }, 1000)     
    }

    public stop() {
        this._isRunning = false
        if (this._interval) {
            window.clearInterval(this._interval)
            console.log("Le jeu s'arrete")
            this._interval = null
        }
    }


    public static getInstance(): GameLoop {
        if (!GameLoop.instance) {
            GameLoop.instance = new GameLoop()
        }
        return GameLoop.instance
    }

}