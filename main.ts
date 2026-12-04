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
let in_air = 965
let threshold = 600
let forward_time = 15
basic.showString("Go!")
basic.forever(function () {
    left = TinkerBott.tracking(TinkerBott.MbPins.Left)
    right = TinkerBott.tracking(TinkerBott.MbPins.Right)
    TinkerBott.colorLight(TinkerBott.RGBLights.RGB_R, 0x000000)
    TinkerBott.colorLight(TinkerBott.RGBLights.RGB_L, 0x000000)
    if (left >= in_air && right >= in_air) {
        TinkerBott.stopcar()
        return
    }
    if (left >= threshold) {
        last_side = 1
        lost_timer = 0
        TinkerBott.motors(5, 100)
        TinkerBott.colorLight(TinkerBott.RGBLights.RGB_L, 0xff0000)
        return
    }
    if (right >= threshold) {
        last_side = 2
        lost_timer = 0
        TinkerBott.motors(100, 5)
        TinkerBott.colorLight(TinkerBott.RGBLights.RGB_R, 0xff0000)
        return
    }
    if (left < threshold && right < threshold) {
        lost_timer += 1
        if (lost_timer < forward_time) {
            TinkerBott.motors(50, 50)
            TinkerBott.colorLight(TinkerBott.RGBLights.RGB_R, 0x00ff00)
            TinkerBott.colorLight(TinkerBott.RGBLights.RGB_L, 0x00ff00)
        } else if (last_side == 1) {
            TinkerBott.motors(-30, 45)
            TinkerBott.colorLight(TinkerBott.RGBLights.RGB_L, 0xff0000)
        } else if (last_side == 2) {
            TinkerBott.motors(45, -30)
            TinkerBott.colorLight(TinkerBott.RGBLights.RGB_R, 0xff0000)
        } else {
            TinkerBott.motors(40, 40)
        }
    }
})
