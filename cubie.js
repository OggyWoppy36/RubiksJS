class Cubie {
    constructor(x, y, z) {
        this.gx = x;
        this.gy = y;
        this.gz = z;
        this.syncWorldPos();

        this.faces = this.populateFaces(x, y, z);
        this.highlight = false;
        this.moving = false;
        this.orientation = mat4Identity();
    }

    syncWorldPos() {
        this.x = this.gx * SIZE;
        this.y = this.gy * SIZE;
        this.z = this.gz * SIZE;
    }

    applyTurn90(axis, dir) {
        const [nx, ny, nz] = rotateGridPoint90(axis, dir, this.gx, this.gy, this.gz);
        this.gx = Math.round(nx);
        this.gy = Math.round(ny);
        this.gz = Math.round(nz);
        this.syncWorldPos();

        this.orientation = mat4RotateAxis90(axis, dir, this.orientation);
    }

    populateFaces(x,y,z) {
        let arr = [];

        if (y<0) {
            arr.push(new Face(0));
        } else if (y>0) {
            arr.push(new Face(5));
        }

        if (z<0) {
            arr.push(new Face(3));
        } else if (z>0) {
            arr.push(new Face(1));
        }

        if (x<0) {
            arr.push(new Face(4));
        } else if (x>0) {
            arr.push(new Face(2));
        }
        return arr;
    }

    display() {
        push();
        translate(this.x,this.y,this.z);
        applyMatrix(...this.orientation)

        fill(0);
        box(SIZE-1);
        
        for (let face of this.faces) {
            face.display();
        }
        
        pop();
    }
}