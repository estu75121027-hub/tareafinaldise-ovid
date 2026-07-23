/* ============================================================
   LECCIÓN 1 — PROPUESTA VISUAL
   ============================================================
   Objetivo de esta lección (sin cambios): aprender a obtener el
   "contexto 2D" del <canvas> y dibujar formas simples (rectángulo
   relleno, círculo relleno y rectángulo con borde). Sigue sin
   haber animación ni movimiento.

   Cambio respecto al original: se reemplazó el fondo gris plano
   y los colores básicos (rojo/verde/azul) por la nueva paleta
   oscura + degradados/glow que se usa en el resto de las
   lecciones rediseñadas, solo para practicar el mismo estilo
   visual desde el principio.
   ============================================================ */

// 1) Obtenemos la referencia al <canvas> definido en index.html
var canvas = document.getElementById("myCanvas");

// 2) Pedimos el "contexto de dibujo" 2D
var ctx = canvas.getContext("2d");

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

/* ---------- Fondo con degradado (antes: gris #eee) ---------- */
var bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
bg.addColorStop(0, "#241640");
bg.addColorStop(1, "#120a24");
ctx.fillStyle = bg;
ctx.fillRect(0, 0, canvas.width, canvas.height);

/* ---------- Rectángulo rosa relleno, con esquinas redondeadas
   y brillo (antes: rectángulo rojo cuadrado) ---------- */
ctx.save();
ctx.shadowColor = "#ff6ec7";
ctx.shadowBlur = 12;
roundRect(20, 40, 50, 50, 8);
ctx.fillStyle = "#ff6ec7";
ctx.fill();
ctx.restore();

/* ---------- Círculo celeste relleno con brillo
   (antes: círculo verde) ---------- */
ctx.save();
ctx.shadowColor = "#7dd3fc";
ctx.shadowBlur = 14;
ctx.beginPath();
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);
ctx.fillStyle = "#7dd3fc";
ctx.fill();
ctx.closePath();
ctx.restore();

/* ---------- Rectángulo amarillo solo con borde (stroke)
   (antes: rectángulo azul semitransparente) ---------- */
ctx.save();
ctx.shadowColor = "rgba(255, 209, 102, 0.6)";
ctx.shadowBlur = 8;
roundRect(160, 10, 100, 40, 6);
ctx.strokeStyle = "#ffd166";
ctx.lineWidth = 2;
ctx.stroke();
ctx.restore();

/* NOTA: en esta lección no hay setInterval ni requestAnimationFrame
   porque todavía no animamos nada; solo dibujamos una vez. */
