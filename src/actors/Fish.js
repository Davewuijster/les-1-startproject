import { Actor, Vector } from "excalibur"
import { Resources } from "../js/resources.js"

export class Fish extends Actor {

    constructor() {
        super({
            pos: new Vector(500, 300)
        })

        this.graphics.use(Resources.Fish.toSprite())

        this.vel = new Vector(-150, 0)
    }
}