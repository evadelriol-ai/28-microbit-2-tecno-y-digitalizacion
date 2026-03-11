let valor_mando = 0
basic.showString("Garage")
basic.pause(500)
basic.showNumber(9)
basic.pause(500)
basic.showLeds(`
    . . . . .
    . . . . #
    . . . # .
    # . # . .
    . # . . .
    `)
basic.pause(500)
irRemote.connectInfrared(DigitalPin.P11)
servos.P0.setAngle(0)
OLED12864_I2C.init(60)
OLED12864_I2C.showString(
0,
0,
"Bienvenido",
1
)
OLED12864_I2C.showString(
1,
0,
"Garage",
1
)
OLED12864_I2C.showString(
2,
0,
"Colegio",
1
)
OLED12864_I2C.showString(
3,
0,
"Mariano",
1
)
basic.forever(function () {
    valor_mando = irRemote.returnIrButton()
    OLED12864_I2C.showString(
    0,
    0,
    "Open: UP arrow",
    1
    )
    OLED12864_I2C.showString(
    0,
    1,
    "Close: DOWN arrow ",
    1
    )
    if (valor_mando == 70) {
        OLED12864_I2C.showString(
        0,
        0,
        "ABRIR",
        1
        )
        servos.P0.setAngle(90)
    }
    basic.pause(500)
    if (valor_mando == 21) {
        OLED12864_I2C.showString(
        0,
        0,
        "CERRAR",
        1
        )
        servos.P0.setAngle(0)
    }
    basic.pause(500)
    if (valor_mando == 64) {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
        basic.clearScreen()
        control.reset()
    }
})
