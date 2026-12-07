/* Лабораторна №8: растрова графіка на полотні canvas (малюнок варіанта 3, №15) */
var canvas, ctx, K = 80, XC = 150, YC = 250;     // K — довжина одиниці у пікселях
var running = false, T0 = 0, extra = [], rafId = null;

function X(x) { return XC + x * K; }
function Y(y) { return YC - y * K; }

function drawAxes() {
  var xm = canvas.width, ym = canvas.height;
  ctx.save(); ctx.lineWidth = 2; ctx.strokeStyle = '#000'; ctx.fillStyle = '#000'; ctx.font = '15px serif';
  ctx.beginPath(); ctx.moveTo(10, YC); ctx.lineTo(xm - 10, YC); ctx.lineTo(xm - 18, YC - 5); ctx.moveTo(xm - 10, YC); ctx.lineTo(xm - 18, YC + 5);
  ctx.moveTo(XC, ym - 10); ctx.lineTo(XC, 10); ctx.lineTo(XC - 5, 18); ctx.moveTo(XC, 10); ctx.lineTo(XC + 5, 18); ctx.stroke();
  ctx.beginPath();
  for (var i = -1; i <= 7; i++) { ctx.moveTo(X(i), YC - 5); ctx.lineTo(X(i), YC + 5); if (i) ctx.fillText(i, X(i) - 4, YC + 22); }
  for (var j = -2; j <= 2; j++) { ctx.moveTo(XC - 5, Y(j)); ctx.lineTo(XC + 5, Y(j)); if (j) ctx.fillText(j, XC - 22, Y(j) + 5); }
  ctx.stroke(); ctx.fillText('X', xm - 25, YC + 22); ctx.fillText('Y', XC + 12, 22); ctx.fillText('0', XC - 14, YC + 18);
  ctx.restore();
}
function sq(x, y, fill, angle) {                  // квадрат 1×1 з лівим нижнім кутом (x,y)
  ctx.save(); ctx.beginPath();
  if (angle) { ctx.translate(X(x + 0.5), Y(y + 0.5)); ctx.rotate(angle); ctx.rect(-K / 2, -K / 2, K, K); }
  else ctx.rect(X(x), Y(y + 1), K, K);
  ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.restore();
}
function circ(cx, cy, r, fill, sx, sy) {
  ctx.save(); ctx.beginPath(); ctx.translate(X(cx), Y(cy)); ctx.scale(sx || 1, sy || 1);
  ctx.arc(0, 0, r * K, 0, 2 * Math.PI); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
function tri(t) {                                  // трикутник (3,0),(2,-1),(4,-1)
  ctx.save(); ctx.beginPath(); ctx.translate(X(3), Y(-2 / 3));   // центр ваги
  if (t) { ctx.rotate(Math.sin(t * 1.5) * 0.6); var s = 1 + 0.25 * Math.sin(t * 2); ctx.scale(s, s); }
  ctx.moveTo(0, -K * (2 / 3)); ctx.lineTo(-K, K / 3); ctx.lineTo(K, K / 3); ctx.closePath();
  ctx.fillStyle = 'blue'; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
function diamond(xe, ye, grad) {                   // ромб із градієнтом (як у прикладі методички)
  ctx.save(); ctx.beginPath(); ctx.lineWidth = 2;
  ctx.moveTo(xe, ye); ctx.lineTo(xe + 50, ye + 50); ctx.lineTo(xe, ye + 100); ctx.lineTo(xe - 50, ye + 50); ctx.closePath();
  var g = ctx.createLinearGradient(xe - 50, ye, xe + 50, ye); g.addColorStop(0, 'yellow'); g.addColorStop(1, 'blue');
  ctx.fillStyle = grad === false ? 'rgba(255,0,0,0.3)' : g; ctx.strokeStyle = 'orange'; ctx.fill(); ctx.stroke(); ctx.restore();
}
function draw(t) {                                  // t — секунди анімації (0 — початковий стан)
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawAxes();
  ctx.strokeStyle = '#000';
  var a = running ? t : 0;
  [[0, 1], [1, -1], [4, -1], [0, -2], [5, -2]].forEach(function (p) { sq(p[0], p[1], 'blue'); });
  sq(5, 1, running ? 'hsl(' + (a * 60 % 360) + ',90%,50%)' : 'blue', running ? a : 0);        // обертання + колір
  circ(2, 1, 1, 'blue');
  circ(4 + (running ? 0.8 * Math.sin(a * 1.5) : 0), 1, 1, 'blue');                            // переміщення
  tri(running ? a : 0);                                                                       // обертання/масштаб
  var s = running ? 1 + 0.6 * Math.abs(Math.sin(a)) : 1;
  circ(4.5, -1.5, 0.5, 'blue', s, s * 0.96);                                                  // зміна розміру
  extra.forEach(function (e) { diamond(e.x, e.y, e.grad); });
}
function loop(ms) { if (!running) return; draw((ms - T0) / 1000); rafId = requestAnimationFrame(loop); }
function toggleAnim() {
  running = !running;
  document.getElementById('btnAnim').textContent = running ? 'Зупинити трансформацію' : 'Запустити трансформацію';
  if (running) { T0 = performance.now(); rafId = requestAnimationFrame(loop); } else { draw(0); }
}
function Add_Figure_Draw() { extra.push({ x: X(6.2), y: Y(2.4), grad: false }); if (!running) draw(0); }
function clearExtra() { extra = []; if (!running) draw(0); }
function doMouseDown(ev) {
  var r = canvas.getBoundingClientRect();
  extra.push({ x: (ev.clientX - r.left) * canvas.width / r.width, y: (ev.clientY - r.top) * canvas.height / r.height, grad: true });
  if (!running) draw(0);
}
window.onload = function () {
  canvas = document.getElementById('drawingCanvas'); ctx = canvas.getContext('2d');
  canvas.addEventListener('mousedown', doMouseDown, false);
  draw(0);
};
