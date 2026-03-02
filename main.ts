let set_degree_to = 0
basic.forever(function () {
    let dagree = 0
    set_degree_to = input.compassHeading()
    if (dagree < 45) {
        basic.showString("N")
    } else if (dagree < 135) {
        basic.showString("E")
    } else if (dagree < 225) {
        basic.showString("S")
    } else if (dagree < 315) {
        basic.showString("W")
    }
})
