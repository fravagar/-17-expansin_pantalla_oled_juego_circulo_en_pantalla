// Dibujar el juego
function dibujarJuego () {
    OLED.clear()
    OLED.writeString("PUNTOS: " + puntos)
    OLED.newLine()
    OLED.drawFilledCircle(objetivoX, objetivoY, 5)
}
// Comprobar si acertamos
input.onButtonPressed(Button.A, function () {
    puntos += 1
    // Nueva posicion aleatoria
    objetivoX = Math.randomRange(5, 122)
    objetivoY = Math.randomRange(15, 60)
    basic.showNumber(puntos)
    music.ringTone(Math.randomRange(131, 968))
    dibujarJuego()
    basic.pause(200)
    music.stopAllSounds()
})
// Reiniciar partida
input.onButtonPressed(Button.B, function () {
    puntos = 0
    objetivoX = 64
    objetivoY = 32
    basic.showNumber(0)
    dibujarJuego()
})
let puntos = 0
let objetivoY = 0
let objetivoX = 0
objetivoX = 64
objetivoY = 32
OLED.init(128, 64)
// Inicio
basic.showNumber(0)
dibujarJuego()
