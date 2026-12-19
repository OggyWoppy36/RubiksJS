function setup() {
    createCanvas(1280,720,WEBGL)
    angleMode(DEGREES)
    noStroke()
    cam = createEasyCam({ distance: 800 });
    speed = 5;
    cube = new Rubik()
}

function getSightedCubie(campos) {
    
}

function keyPressed() {
    console.log("6767")
    cube.rotateSlice("x",1,-1); 
}

function draw() {
    background(150,140,130);
    
    //getSightedCubie(cam.camEYE).highlight = true
    cube.animate(speed);
    cube.display();
}