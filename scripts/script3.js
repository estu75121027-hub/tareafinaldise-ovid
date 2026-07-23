/* ============================================================
   LECCIÓN 3 — PROPUESTA VISUAL
   ============================================================
   Objetivo (sin cambios): la pelota rebota en los 4 bordes del
   canvas en vez de salirse de la pantalla.

   Cambio visual: mismo tratamiento que la Lección 2 (fondo con
   degradado + pelota con degradado radial y brillo).
   ============================================================ */

var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

var ballRadius = 10;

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
    var g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, ballRadius);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#7dd3fc");

    ctx.save();
    ctx.shadowColor = "#7dd3fc";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.closePath();
    ctx.restore();
}

function draw() {
    drawBackground();
    drawBall();

    // Rebote horizontal: si el próximo x se pasa del borde
    // derecho o del izquierdo, invertimos dx
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }

    // Rebote vertical: si el próximo y se pasa del borde
    // inferior o del superior, invertimos dy
    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) {
        dy = -dy;
    }

    x += dx;
    y += dy;
}

setInterval(draw, 10);
