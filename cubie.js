class Cubie {
    constructor(x,y,z) {
        this.x = x*SIZE
        this.y = y*SIZE
        this.z = z*SIZE
        this.faces = this.populateFaces(x,y,z)
        this.highlight = false
    }

    populateFaces(x,y,z) {
        let arr = []

        if (y<0) {
            arr.push(new Face(0))
        } else if (y>0) {
            arr.push(new Face(5))
        }

        if (z<0) {
            arr.push(new Face(3))
        } else if (z>0) {
            arr.push(new Face(1))
        }

        if (x<0) {
            arr.push(new Face(4))
        } else if (x>0) {
            arr.push(new Face(2))
        }
        return arr;
    }

    display() {
        push();
        translate(this.x,this.y,this.z);
        fill(0)
        box(SIZE)
        for (let face of this.faces) {
            face.display()
        }
        pop();
    }
}