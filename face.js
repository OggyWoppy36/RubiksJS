
class Face {

    constructor(side) {
        this.side = side;
        this.col = Face.get_face_col(side);
        [this.theta, this.phi] = get_side_angle(side);
    }


    
    static get_face_col(side) {
        switch(side) {
            case 0:
                return color(240,240,230);
            case 1:
                return color(200,10,10);
            case 2:
                return color(30,30,200);
            case 3:
                return color(220,110,10);
            case 4:
                return color(10,150,10);
            case 5:
                return color(200,200,10);
        }
    }

    display() {
        push();
        rotateY(this.phi);
        rotateX(-this.theta);
        translate(0,-HALF-1,0);
        rotateX(90);
        fill(this.col);
        plane(SIZE*0.9,SIZE*0.9);
        pop();
    }
}
        
            
