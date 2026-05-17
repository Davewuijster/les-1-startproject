import { ActionCompleteEvent } from "excalibur";
import { Actor, Vector } from "excalibur"
import { Resources } from "../js/resources.js"
export class Bubble extends Actor {

    constructor() {
        super({
            pos: new Vector(500, 300)
        })  
        this.graphics.use(Resources.Bubble.toSprite())
        this.vel = new Vector(0, -100)
        //this.events.on("exitviewport", (e) => this.bubbleLeft(e))
        this.events.on("exitviewport", (e) => {
    this.pos.y = 720
    this.pos.x = Math.random() * 1280
})
    }
}
