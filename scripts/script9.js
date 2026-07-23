/* ============================================================
   LECCIÓN 9 — PROPUESTA VISUAL
   ============================================================
   Objetivo (sin cambios): controlar la paleta también con el
   mouse, escuchando el evento "mousemove", además del teclado.

   Cambio visual: mismo tratamiento que la Lección 8 (fondo,
   pelota, paleta, ladrillos por color de fila y marcador con
   sombra).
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

var brickRowCount = 5;
var brickColumnCount = 3;
var brickWidth = 75;
var brickHeight = 20;
var brickPadding = 10;
var brickOffsetTop = 30;
var brickOffsetLeft = 30;

var brickColors = ["#ff6ec7", "#ff9f6e", "#ffd166", "#7dd3fc", "#a78bfa"];

var score = 0;

var bricks = [];
for (var c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (var r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
// Escuchamos el movimiento del mouse sobre el documento
document.addEventListener("mousemove", mouseMoveHandler, false);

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

// Calcula la posición del mouse relativa al canvas y mueve la
// paleta para que quede centrada en esa posición horizontal
function mouseMoveHandler(e) {
    var relativeX = e.clientX - canvas.offsetLeft;
    if (relativeX > 0 && relativeX < canvas.width) {
        paddleX = relativeX - paddleWidth / 2;
    }
}

function collisionDetection() {
    for (var c = 0; c < brickColumnCount; c++) {
        for (var r = 0; r < brickRowCount; r++) {
            var b = bricks[c][r];
            if (b.status == 1) {
                if (x > b.x && x < b.x + brickWidth &&
                    y > b.y && y < b.y + brickHeight) {
                    dy = -dy;
                    b.status = 0;
                    score++;
                    if (score == brickRowCount * brickColumnCount) {
                        alert("YOU WIN, CONGRATS!");
                        document.location.reload();
                    }
                }
            }
        }
    }
}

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

function drawBricks() {
    for (var c = 0; c < brickColumnCount; c++) {
        for (var r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status == 1) {
                var brickX = (r * (brickWidth + brickPadding)) + brickOffsetLeft;
                var brickY = (c * (brickHeight + brickPadding)) + brickOffsetTop;
                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                var color = brickColors[r % brickColors.length];

                ctx.save();
                ctx.shadowColor = color;
                ctx.shadowBlur = 8;
                roundRect(brickX, brickY, brickWidth, brickHeight, 5);
                ctx.fillStyle = color;
                ctx.fill();
                ctx.restore();
            }
        }
    }
}

function drawScore() {
    ctx.save();
    ctx.font = "bold 15px Segoe UI, Arial";
    ctx.fillStyle = "#f1e9ff";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 4;
    ctx.fillText("Score: " + score, 10, 22);
    ctx.restore();
}

function draw() {
    drawBackground();
    drawBricks();
    drawBall();
    drawPaddle();
    drawScore();
    collisionDetection();

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }
    if (y + dy < ballRadius) {
        dy = -dy;
    } else if (y + dy > canvas.height - ballRadius) {
        if (x > paddleX && x < paddleX + paddleWidth) {
            dy = -dy;
        } else {
            alert("GAME OVER");
            document.location.reload();
        }
    }

    // Se mantiene también el control por teclado (no son excluyentes)
    if (rightPressed && paddleX < canvas.width - paddleWidth) {
        paddleX += 7;
    } else if (leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    x += dx;
    y += dy;
}

setInterval(draw, 10);
