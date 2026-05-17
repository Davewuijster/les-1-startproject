import '../css/style.css'
import { Actor, Engine, Vector, DisplayMode } from "excalibur"
import { Resources, ResourceLoader } from './resources.js'
import { Background } from "../actors/Background.js"
import { Fish } from "../actors/Fish.js"
import { Bones } from "../actors/Bones.js"
import { Bubble } from "../actors/Bubble.js"
import { Shark } from "../actors/Shark.js"

export class Game extends Engine {

    constructor() {
        super({
            width: 1280,
            height: 720,
            maxFps: 60,
            displayMode: DisplayMode.FitScreen
        })
        this.start(ResourceLoader).then(() => this.startGame())
    }

    startGame() {

        console.log("Game start")

        const background = new Background()

        this.add(background)


        const fish = new Fish()

        fish.events.on("exitviewport", (e) => this.fishLeft(e))
        this.add(fish)


        const shark = new Shark()
        this.add(shark)


        const bones = new Bones()
        this.add(bones)


        for (let i = 0; i < 15; i++) {
            const bubble = new Bubble()
            this.add(bubble)
        }
    }

    fishLeft(e) {
        e.target.pos = new Vector(1350, 300)
    }
}

new Game()
