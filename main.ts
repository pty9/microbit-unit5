function debug () {
    serial.writeValue("left", TinkerBott.tracking(TinkerBott.MbPins.Left))
    serial.writeValue("right", TinkerBott.tracking(TinkerBott.MbPins.Right))
    serial.writeValue("side", last_side)
    basic.pause(50)
}
let lost_timer = 0
let right = 0
let left = 0
let last_side = 0
last_side = 0
let in_air = 1000
let threshold = 500
let forward_time = 15
basic.showString("Go!")
basic.forever(function () {
    left = TinkerBott.tracking(TinkerBott.MbPins.Left)
    right = TinkerBott.tracking(TinkerBott.MbPins.Right)
    if (left >= in_air && right >= in_air) {
        TinkerBott.stopcar()
    }
    if (left >= threshold) {
        last_side = 1
        lost_timer = 0
        TinkerBott.motors(1, 55)
    }
    if (right >= threshold) {
        last_side = 2
        lost_timer = 0
        TinkerBott.motors(55, 1)
    }
    if (left < threshold && right < threshold) {
        lost_timer += 1
        if (lost_timer < forward_time) {
            TinkerBott.motors(50, 50)
        } else if (last_side == 1) {
            TinkerBott.motors(-30, 45)
        } else if (last_side == 2) {
            TinkerBott.motors(45, -30)
        } else {
            TinkerBott.motors(40, 40)
        }
    }
})
