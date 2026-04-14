// import { GameStore } from "./GameStore"
// TODO: GameLoop - Retrieve GameStore and calculate passive production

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

  private tick(): void {
    // const gameStore = GameStore.getInstance()
    // TODO: GameLoop - Retrieve GameStore and calculate passive production
    console.log("Tick!")
  }

  public start(): void {
    // If already running, do nothing
    if (this._isRunning) return

    this._isRunning = true
    this._interval = window.setInterval(() => {
      this.tick()
    }, 1000)
  }

  public stop(): void {
    this._isRunning = false
    if (this._interval) {
      window.clearInterval(this._interval)
      console.log("Game stopped")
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