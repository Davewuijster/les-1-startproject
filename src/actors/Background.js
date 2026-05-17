import { Actor, Vector } from "excalibur"
import { Resources } from "../js/resources.js"

export class Background extends Actor {

    constructor() {
        super({
            pos: new Vector(640, 360)
        })
        this.graphics.use(Resources.Background.toSprite())
    }
}