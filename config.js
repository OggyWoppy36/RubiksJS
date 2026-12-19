var SIDE = {
    "WHITE": 0,
    "RED": 1,
    "BLUE": 2,
    "ORANGE": 3,
    "GREEN": 4,
    "YELLOW": 5,
}
var SIZE = 100
var HALF = 50

function get_side_angle(side) {
    switch(side) {
        case 0:
            return [0, 0]
        case 1:
            return [90, 0]
        case 2:
            return [90, 90]
        case 3:
            return [90, 180]
        case 4:
            return [90, -90]
        case 5:
            return [180, 0]
    }
}