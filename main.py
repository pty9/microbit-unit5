def debug():
    serial.write_value("left", TinkerBott.tracking(TinkerBott.MbPins.LEFT))
    serial.write_value("right", TinkerBott.tracking(TinkerBott.MbPins.RIGHT))
    serial.write_value("side", last_side)
    basic.pause(50)
lost_timer = 0
right = 0
left = 0
last_side = 0
last_side = 0
in_air = 950
threshold = 750
forward_time = 25
basic.show_string("Go!")

def on_forever():
    global left, right, last_side, lost_timer
    left = TinkerBott.tracking(TinkerBott.MbPins.LEFT)
    right = TinkerBott.tracking(TinkerBott.MbPins.RIGHT)
    if left >= in_air and right >= in_air:
        TinkerBott.stopcar()
        return
    if left >= threshold:
        last_side = 1
        lost_timer = 0
        TinkerBott.motors(5, 55)
        return
    if right >= threshold:
        last_side = 2
        lost_timer = 0
        TinkerBott.motors(55, 5)
        return
    if left < threshold and right < threshold:
        lost_timer += 1
        if lost_timer < forward_time:
            TinkerBott.motors(50, 50)
        elif last_side == 1:
            TinkerBott.motors(-30, 45)
        elif last_side == 2:
            TinkerBott.motors(45, -30)
        else:
            TinkerBott.motors(40, 40)
    debug()
basic.forever(on_forever)
