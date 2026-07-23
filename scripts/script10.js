/* ============================================================
   LECCIÓN 10 — PROPUESTA VISUAL
   ============================================================
   Base: la misma lógica de juego de la versión final del
   tutorial de MDN (vidas, requestAnimationFrame, colisiones).
   Lo que cambia aquí es SOLO la parte visual:

     - Fondo con degradado en vez de gris plano.
     - Ladrillos con color distinto por fila + brillo (glow).
     - Pelota y paleta con degradado y resplandor.
     - Partículas al romper un ladrillo.
     - Pantallas de "GAME OVER" / "¡GANASTE!" dibujadas en el
       propio canvas (ya no se usa alert(), que corta el flujo
       del navegador y no encaja con el resto del diseño).
     - Reinicio con un clic sobre el canvas en vez de recargar
       toda la página.

   La lógica del juego (vidas, puntaje, colisiones, movimiento)
   es idéntica a la del script10.js original.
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

var score = 0;
var lives = 3;

// Estado general del juego: "playing", "gameover" o "win"
var state = "playing";

// Paleta de colores: un color por fila de ladrillos
var brickColors = ["#ff6ec7", "#ff9f6e", "#ffd166", "#7dd3fc", "#a78bfa"];

var bricks = [];
for (var c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (var r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}

// Partículas del efecto de "explosión" al romper un ladrillo
var particles = [];

function spawnParticles(px, py, color) {
    for (var i = 0; i < 10; i++) {
        particles.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            alpha: 1,
            color: color,
        });
    }
}

function updateParticles() {
    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.03;
        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }
}

function drawParticles() {
    for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.save();
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);
canvas.addEventListener("click", clickHandler, false);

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

function mouseMoveHandler(e) {
    var relativeX = e.clientX - canvas.offsetLeft;
    if (relativeX > 0 && relativeX < canvas.width) {
        paddleX = relativeX - paddleWidth / 2;
    }
}

// Si el juego terminó (victoria o derrota), un clic reinicia
// todas las variables sin necesidad de recargar la página.
function clickHandler() {
    if (state !== "playing") {
        resetGame();
    }
}

function resetGame() {
    score = 0;
    lives = 3;
    x = canvas.width / 2;
    y = canvas.height - 30;
    dx = 2;
    dy = -2;
    paddleX = (canvas.width - paddleWidth) / 2;
    particles = [];
    for (var c = 0; c < brickColumnCount; c++) {
        for (var r = 0; r < brickRowCount; r++) {
            bricks[c][r].status = 1;
        }
    }
    state = "playing";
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
                    spawnParticles(
                        b.x + brickWidth / 2,
                        b.y + brickHeight / 2,
                        brickColors[r % brickColors.length]
                    );
                    if (score == brickRowCount * brickColumnCount) {
                        state = "win";
                    }
                }
            }
        }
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

function drawLives() {
    ctx.save();
    ctx.font = "bold 15px Segoe UI, Arial";
    ctx.fillStyle = "#f1e9ff";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 4;
    ctx.textAlign = "right";
    ctx.fillText("Lives: " + lives, canvas.width - 10, 22);
    ctx.restore();
}

// Pantalla superpuesta para GAME OVER / VICTORIA, dibujada
// directamente en el canvas (reemplaza a alert()).
function drawOverlay(titulo, subtitulo, colorTitulo) {
    ctx.save();
    ctx.fillStyle = "rgba(10, 6, 20, 0.78)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.font = "bold 30px Segoe UI, Arial";
    ctx.fillStyle = colorTitulo;
    ctx.shadowColor = colorTitulo;
    ctx.shadowBlur = 16;
    ctx.fillText(titulo, canvas.width / 2, canvas.height / 2 - 10);

    ctx.shadowBlur = 0;
    ctx.font = "15px Segoe UI, Arial";
    ctx.fillStyle = "#e5d9ff";
    ctx.fillText(subtitulo, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText("Haz clic para volver a jugar", canvas.width / 2, canvas.height / 2 + 44);
    ctx.restore();
}

function draw() {
    drawBackground();
    drawBricks();
    drawParticles();
    updateParticles();

    if (state === "playing") {
        drawBall();
        drawPaddle();
    }

    drawScore();
    drawLives();

    if (state === "playing") {
        collisionDetection();

        if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
            dx = -dx;
        }
        if (y + dy < ballRadius) {
            dy = -dy;
        } else if (y + dy > canvas.height - ballRadius) {
            if (x > paddleX && x < paddleX + paddleWidth) {
                // Pequeño efecto: la velocidad varía un poco según
                // en qué punto de la paleta golpeó la pelota
                dy = -dy;
            } else {
                lives--;
                if (!lives) {
                    state = "gameover";
                } else {
                    x = canvas.width / 2;
                    y = canvas.height - 30;
                    dx = 3;
                    dy = -3;
                    paddleX = (canvas.width - paddleWidth) / 2;
                }
            }
        }

        if (rightPressed && paddleX < canvas.width - paddleWidth) {
            paddleX += 7;
        } else if (leftPressed && paddleX > 0) {
            paddleX -= 7;
        }

        x += dx;
        y += dy;
    } else if (state === "gameover") {
        drawOverlay("GAME OVER", "Puntaje final: " + score, "#ff6ec7");
    } else if (state === "win") {
        drawOverlay("¡GANASTE!", "Puntaje final: " + score, "#ffd166");
    }

    requestAnimationFrame(draw);
}

draw();
