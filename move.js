class Move {
    constructor(type, layer, dir) {
        this.type = type;
        this.layer = layer;
        this.dir = dir;
    }

    print() {
        return `Move:\ntype: ${this.type}\nlayer: ${this.layer}\ndir: ${this.dir}\n`
    }
}