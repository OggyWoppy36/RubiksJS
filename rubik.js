class Rubik {
    constructor() {
        this.cubies = this.populateCubies();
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
        let x = xp+1, y = yp+1, z = zp+1
        return this.cubies[x*9+y*3+z];
    }

    display() {
        for (let cubie of this.cubies) {
            cubie.display()
            cubie.highlight = false
        }
    }
      
}