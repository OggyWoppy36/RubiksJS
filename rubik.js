class Rubik {
    

    constructor() {
        this.cubies = this.populateCubies();
        this.slices = 
        [[],[],[], //x slices
        [],[],[],  // y slices
        [],[],[]]; // z slices
        
        this.#getSlices();
        this.movingSlice = null;
        this.movingAngleOffset = 0;
        this.movingDir = 0;
    }

    #getSlices() {
        this.slices = [[], [], [], [], [], [], [], [], []];
        for (const cubie of this.cubies) {
            this.slices[Slice.X0 + (cubie.gx + 1)].push(cubie);
            this.slices[Slice.Y0 + (cubie.gy + 1)].push(cubie);
            this.slices[Slice.Z0 + (cubie.gz + 1)].push(cubie);
        }
    }

    rotateSlice(type, layer, dir) {
        if (!"xyz".includes(type) || type.length != 1) return;
        if (oob(layer)) return;
        let slice = null;
        if (type === "x") slice = layer+1;
        else if (type === "y") slice = layer+4;
        else if (type === "z") slice = layer+7;
        this.movingSlice = slice;
        this.movingDir = dir;
        return "success";
    }

    populateCubies() {
        let arr = [];
        for (let x=0; x<3; x++) {
            for (let y=0; y<3; y++) {
                for (let z=0; z<3; z++) {
                    arr.push(new Cubie(x-1,y-1,z-1));
                }
            }
        }
        return arr;
    }

    

    getCubie(xp,yp,zp) {
        if (oob(xp) || oob(yp) || oob(zp)) return null;
        return this.cubies.find(
            (c) => c.gx === xp && c.gy === yp && c.gz === zp
        ) ?? null;
    }

    #finishRotation(slice, dir) {
        let axis;
        if (slice < 3) axis = "x";
        else if (slice < 6) axis = "y";
        else axis = "z";

        const movingCubies = this.slices[slice];
        for (const cubie of movingCubies) {
            cubie.applyTurn90(axis, dir);
        }

        this.#getSlices();
    }

    animate() {
        if (this.movingSlice == null) return;
        
        const delta = this.movingDir * speed;
        this.movingAngleOffset += delta;

        if (Math.abs(this.movingAngleOffset) >= 90) {
            const snappedDir = Math.sign(this.movingAngleOffset) || this.movingDir;
            this.#finishRotation(this.movingSlice, snappedDir);
            this.movingSlice = null;
            this.movingAngleOffset = 0;
            this.movingDir = 0;
        }
    }

    display() {
        // for (let cubie of this.cubies) {
        //     cubie.display()
        //     cubie.highlight = false
        // }

        const activeCubies = this.movingSlice != null ? new Set(this.slices[this.movingSlice]) : null;

        for (let cubie of this.cubies) {
            if (activeCubies && activeCubies.has(cubie)) {
                push();
                if (this.movingSlice < 3) rotateX(this.movingAngleOffset);
                else if (this.movingSlice < 6) rotateY(this.movingAngleOffset);
                else rotateZ(this.movingAngleOffset);
                cubie.display();
                pop();
            } else {
                cubie.display();
            }
            cubie.highlight = false;
        }
    }
      
}