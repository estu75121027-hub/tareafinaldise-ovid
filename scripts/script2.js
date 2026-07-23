/* ============================================================
   LECCIÓN 2 — PROPUESTA VISUAL
   ============================================================
   Objetivo (sin cambios): animación básica moviendo la pelota
   con setInterval, sin rebote todavía (se sale del canvas y
   sigue "viajando" fuera de la vista; eso se corrige en la
   Lección 3).

   Cambio visual: fondo con degradado oscuro en vez de gris
   plano, y la pelota ahora tiene un degradado radial + brillo
   (glow) en vez de un color plano.
   ============================================================ */

var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

var x = canvas.width / 2;
var y = canvas.height - 30;

var dx = 2;
var dy = -2;

function drawBackground() {
    var g = ctx.createLinearGradient(0, 0, 0, canvas.height);
    g.addColorStop(0, "#241640");
    g.addColorStop(1, "#120a24");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawBall() {
    var g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 10);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#7dd3fc");

    ctx.save();
    ctx.shadowColor = "#7dd3fc";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.closePath();
    ctx.restore();
}

function draw() {
    // clearRect ya no alcanza, porque ahora el fondo no es liso:
    // repintamos el degradado completo en cada fotograma antes
    // de dibujar la pelota (equivale al clearRect original).
    drawBackground();
    drawBall();

    x += dx;
    y += dy;
}

setInterval(draw, 10);
