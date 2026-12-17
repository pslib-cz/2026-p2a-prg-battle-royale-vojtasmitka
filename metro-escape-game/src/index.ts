console.log("V Česku došel kofein a ty jsi jediný kdo má klíče od poslední pražírny kávy v Praze")


class Enemy {
    protected heartsNow: number;
    protected heartsMax: number;

    constructor(heartsNow: number, hearstMax: number){
        this.heartsNow = heartsNow;
        this.heartsMax = hearstMax;
    }

    get heart(): number{
        return this.heartsNow;
    }
    get max(): number{
        return this.heartsMax
    }
    get alive(): boolean{
        if(this.heartsNow > 0){
            return true
        } return false
    }

    receiveDamage(damage: number){
        if(damage < this.heartsNow){
            this.heartsNow = this.heartsNow - damage
        }else{
            this.heartsNow = 0}
        
    }




}

const guy = new Enemy(100, 1000)
const inspector = new Enemy(200, 1000)
const homeless = new Enemy(50, 1000)
const sportGuy = new Enemy(150, 1000)
const security = new Enemy(250, 1000)



console.log(sportGuy.heart, sportGuy.alive);