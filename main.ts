input.onGesture(Gesture.TiltLeft, function () {
	
})
let list: number[] = []
basic.showString("Hello!")
basic.forever(function () {
    list = [0, 1]
    game.startCountdown(10000)
    game.removeLife(0)
    game.addScore(1)
})
