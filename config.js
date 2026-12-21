const SIDE = {
    "WHITE": 0,
    "RED": 1,
    "BLUE": 2,
    "ORANGE": 3,
    "GREEN": 4,
    "YELLOW": 5,
};
var SIZE = 100;
var HALF = 50;

function get_side_angle(side) {
    switch(side) {
        case 0:
            return [0, 0];
        case 1:
            return [90, 0];
        case 2:
            return [90, 90];
        case 3:
            return [90, 180];
        case 4:
            return [90, -90];
        case 5:
            return [180, 0];
    }
}

function oob(r) {
    return (r>1 || r<-1);
}

const Slice = Object.freeze({
    X0: 0,
    X1: 1,
    X2: 2,
    Y0: 3,
    Y1: 4,
    Y2: 5,
    Z0: 6,
    Z1: 7,
    Z2: 8,
});


function mat4Identity() {
    return [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1,
    ];
}


function RotateMat90(axis, dir, m) {
    const s = dir >= 0 ? 1 : -1;
    let r;

    if (axis === "x") {
        // [ 1,  0,  0 ]
        // [ 0,  0, -s ]
        // [ 0,  s,  0 ]
        r = [
            1,  0, 0, 0,
            0,  0, s, 0,
            0, -s, 0, 0,
            0,  0, 0, 1,
        ];
    } else if (axis === "y") {
        // [  0, 0, s ]
        // [  0, 1, 0 ]
        // [ -s, 0, 0 ]
        r = [
            0, 0, -s, 0,
            0, 1,  0, 0,
            s, 0,  0, 0,
            0, 0,  0, 1,
        ];
    } else {
        // z:
        // [ 0, -s, 0 ]
        // [ s,  0, 0 ]
        // [ 0,  0, 1 ]
        r = [
            0,  s, 0, 0,
           -s,  0, 0, 0,
            0,  0, 1, 0,
            0,  0, 0, 1,
        ];
    }

    return matMult(r, m);
}

function matMult(a, b) {
    const out = new Array(16).fill(0);
    for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 4; row++) {
            out[col * 4 + row] =
                a[0 * 4 + row] * b[col * 4 + 0] +
                a[1 * 4 + row] * b[col * 4 + 1] +
                a[2 * 4 + row] * b[col * 4 + 2] +
                a[3 * 4 + row] * b[col * 4 + 3];
        }
    }
    return out;
}

function rotatePoint(axis, dir, x, y, z) {
    const s = dir >= 0 ? 1 : -1;
    if (axis === "x") {
        return [x, -s * z, s * y];
    }
    if (axis === "y") {
        return [s * z, y, -s * x];
    }
    return [-s * y, s * x, z];
}