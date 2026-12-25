function preload() {
    font = loadFont("sans.ttf");
}

function setup() {
    createCanvas(windowWidth,windowHeight,WEBGL);
    SIZE = min(windowWidth,windowHeight)/8;
    HALF = SIZE/2;
    angleMode(DEGREES);
    noStroke();
    cam = createEasyCam({ 
        distance: 800,
        center: [0,0,0],
        rotation: [0.96803497, -0.22492420, 0.11098377, 0]

    });
    cam.setPanScale(0);
    cam.setZoomScale(0.0001);
    cam.distance_max = 1400;
    cam.distance_min = 650;
    speed = 5;
    cube = new Rubik()
    textFont(font);
    textSize(36);
    textAlign(CENTER, CENTER);
    controlsText = createElement("controls",
"Controls<br>MOUSE: Click+Drag to rotate cube<br>SHIFT: Opposite Turn<br>SPACE: Turn Center<br>S/D/F/J/K/L: Make Turns (Labelled)");
    controlsText.position(10,10);
    controlsText.style("font-size","24px");
    controlsText.style("font-family","font")
    controlsText.style("color","white");
    //controlsText.size(200,200);
}

function keyPressed() {
    if (key === " ") return false;
    queue = (cube.movingSlice !== null);

    const dir = (keyIsDown(16)) ? -1 : 1;
    const k = key.toLowerCase();
    const space = keyIsDown(32);

    let move = null;
    if (space) {
        console.log("space down")
        switch(k) {
            case "j": move = new Move("x",0,dir); break;
            case "k": move = new Move("y",0,dir); break;
            case "l": move = new Move("z",0,dir); break;
            case "f": move = new Move("x",0,dir); break;
            case "d": move = new Move("y",0,dir); break;
            case "s": move = new Move("z",0,dir); break;
        }
    } else {
        switch(k) {
            case "j": move = new Move("x",1,dir); break;
            case "k": move = new Move("y",1,dir); break;
            case "l": move = new Move("z",1,dir); break;
            case "f": move = new Move("x",-1,dir); break;
            case "d": move = new Move("y",-1,dir); break;
            case "s": move = new Move("z",-1,dir); break;
        }
    }
    if (move) {
        console.log(move);
        if (queue) cube.queueMove(move);
        else cube.rotateSlice(move);
    }
}

function draw() {
    background(150,140,130);
    indicateKeys()
    cube.animate(speed);
    
    cube.display();
    
}


function mousePressed() {
    if (mouseButton == 'right' || mouseButton == 'center') {
        return;
    }
}

function indicateKeys() {
    const dist = 250;
    drawText("F", -dist, 0, 0);
    drawText("J", dist, 0, 0);
    drawText("D", 0, -dist, 0);
    drawText("K", 0, dist, 0);
    drawText("S", 0, 0, -dist);
    drawText("L", 0, 0, dist);
}

function drawText(str, x, y, z) {
    push();
    angleMode(RADIANS);
    translate(x,y,z);
    let rot = cam.getRotation();
    let ang = 2*acos(constrain(rot[0], -1, 1));
    let s = sqrt(1 - rot[0]*rot[0]);
    if (s > 0.0001) {
        rotate(-ang, [rot[1] / s, rot[2] / s, rot[3] / s]);
    }
    
    stroke(0);
    strokeWeight(5);
    fill(255);
    text(str,0,0);
    angleMode(DEGREES);
    pop();
}
