/* ============================================================
   LECCIÓN 4 — PROPUESTA VISUAL
   ============================================================
   Objetivo (sin cambios): dibujar la paleta y moverla con las
   flechas del teclado (keydown / keyup).

   Cambio visual: se agrega drawBackground() y la pelota/paleta
   pasan a tener degradado + brillo + esquinas redondeadas
   (antes eran rectángulos planos de un solo color).
   ============================================================ */

var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");
var ballRadius = 10;

var x = canvas.width / 2;
var y = canvas.height - 30;
var dx = 2;
var dy = -2;

var paddleHeight = 12;
var paddleWidth = 75;
var paddleX = (canvas.width - paddleWidth) / 2;

var rightPressed = false;
var leftPressed = false;

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);

function keyDownHandler(e) {
    if (e.keyCode == 39) {
        rightPressed = true;
    } else if (e.keyCode == 37) {
        leftPressed = true;
    }
}

function keyUpHandler(e) {
    if (e.keyCode == 39) {
        rightPressed = false;
    } else if (e.keyCode == 37) {
        leftPressed = false;
    }
}

// Utilidad para dibujar rectángulos con esquinas redondeadas
function roundRect(x, y, w, h, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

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

function drawPaddle() {
    var g = ctx.createLinearGradient(paddleX, 0, paddleX + paddleWidth, 0);
    g.addColorStop(0, "#7dd3fc");
    g.addColorStop(1, "#ff6ec7");

    ctx.save();
    ctx.shadowColor = "rgba(255, 110, 199, 0.6)";
    ctx.shadowBlur = 12;
    roundRect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight, 6);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
}

function draw() {
    drawBackground();
    drawBall();
    drawPaddle();

    // Rebote en las 4 paredes (todavía sin distinguir "game over")
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }
    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) {
        dy = -dy;
    }

    // Movimiento de la paleta, respetando los límites del canvas
    if (rightPressed && paddleX < canvas.width - paddleWidth) {
        paddleX += 7;
    } else if (leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    x += dx;
    y += dy;
}

setInterval(draw, 10);
