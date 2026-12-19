function setup() {
    createCanvas(1280,720,WEBGL)
    angleMode(DEGREES)
    noStroke()
    cam = createEasyCam({ distance: 750 });
    
    cube = new Rubik()
}

function getSightedCubie(campos) {
    
}


function draw() {
    background(150,140,130)
    //getSightedCubie(cam.camEYE).highlight = true
    cube.display()
}