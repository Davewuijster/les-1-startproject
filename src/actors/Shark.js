import { Actor, Vector } from "excalibur"
import { Resources } from "../js/resources.js"
export class Shark extends Actor {

    constructor() {
        super({
            pos: new Vector(500, 300)
        })
        this.graphics.use(Resources.Shark.toSprite())
        this.vel = new Vector(-150, 0)
        this.scale = new Vector(-1, 1)
        this.events.on("exitviewport", (e) => this.reset(e))
    }
}