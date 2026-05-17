import { Actor, Vector } from "excalibur"
import { Resources } from "../js/resources.js"

export class Bones extends Actor {

    constructor() {
        super({
            pos: new Vector(500, 300)
        })
        this.graphics.use(Resources.Bones.toSprite())
    }
}