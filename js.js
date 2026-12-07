/* Лабораторна №7: обробка подій, BOM/DOM, регулярні вирази, масиви (варіант 15) */
var loadTime = new Date();   // момент звернення до сторінки (завдання 3.4)

/* ---------- 1. Події вікна (тег BODY) ---------- */
function log(msg) {
  var box = document.getElementById('log');
  console.log(msg);
  if (box) { box.value = new Date().toLocaleTimeString() + '  ' + msg + '\n' + box.value; }
}
function onBodyLoad() {
  attachEvents();
  var last = null;
  try { last = localStorage.getItem('lastUnload'); } catch (e) {}
  log('onload: сторінку повністю завантажено' + (last ? ' (попередній вихід зі сторінки: ' + last + ')' : ''));
}
function onBodyUnload() {                 // повідомлення не видно – зберігаємо час виходу
  try { localStorage.setItem('lastUnload', new Date().toLocaleString()); } catch (e) {}
  console.log('onunload: вихід зі сторінки');
}
window.addEventListener('beforeunload', function () { console.log('onbeforeunload (аналог onbeforeonload)'); });

/* ---------- 2. Події елементів ---------- */
var colors = ['darkred', 'darkgreen', 'navy', 'purple', 'darkorange', 'teal'];
var ci = 0;
function nextColor() { ci = (ci + 1) % colors.length; return colors[ci]; }
function elemEvent(ev, name) {
  var t = ev.currentTarget || ev.target;
  var tag = t.tagName + (t.id ? '#' + t.id : '');
  log(name + ' на <' + tag + '>');
  switch (name) {
    case 'onclick':      t.style.color = nextColor(); break;
    case 'ondblclick':   t.style.fontSize = (parseInt(getComputedStyle(t).fontSize) + 4) + 'px'; break;
    case 'onmouseover':  t.style.backgroundColor = '#ffffcc'; break;
    case 'onmouseout':   t.style.backgroundColor = ''; break;
    case 'onmousedown':  t.style.textDecoration = 'underline'; break;
    case 'onmouseup':    t.style.textDecoration = 'none'; break;
    case 'onmousewheel': t.style.letterSpacing = (ev.deltaY > 0 ? '3px' : '0'); break;
  }
}
var lastMove = 0;
function onMove(ev) {                    // обмеження частоти повідомлень
  var n = Date.now();
  if (n - lastMove > 400) { lastMove = n; log('onmousemove: x=' + ev.clientX + ', y=' + ev.clientY); }
}
function attachEvents() {
  var names = ['click', 'dblclick', 'mouseover', 'mouseout', 'mousedown', 'mouseup'];
  document.querySelectorAll('.ev').forEach(function (el) {
    names.forEach(function (n) { el.addEventListener(n, function (e) { elemEvent(e, 'on' + n); }); });
    el.addEventListener('mousemove', onMove);
    el.addEventListener('wheel', function (e) { elemEvent(e, 'onmousewheel'); });
  });
  var sc = document.getElementById('scrollbox');
  sc.addEventListener('scroll', function () {
    sc.style.backgroundColor = 'hsl(' + (sc.scrollTop % 360) + ',70%,90%)';
    log('onscroll: scrollTop=' + sc.scrollTop);
  });
  /* drag & drop */
  var drag = document.getElementById('dragme'), drop = document.getElementById('dropzone');
  drag.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text', 'dragme'); log('ondragstart'); });
  drag.addEventListener('drag', function () { var n = Date.now(); if (n - lastMove > 600) { lastMove = n; log('ondrag'); } });
  drag.addEventListener('dragend', function () { log('ondragend'); });
  drop.addEventListener('dragenter', function () { drop.style.background = '#cfe8cf'; log('ondragenter'); });
  drop.addEventListener('dragleave', function () { drop.style.background = ''; log('ondragleave'); });
  drop.addEventListener('dragover', function (e) { e.preventDefault(); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); drop.style.background = ''; drop.appendChild(drag); log('ondrop: елемент скинуто'); });
  /* малюнки: події миші */
  document.querySelectorAll('.pic').forEach(function (img) {
    img.addEventListener('mouseover', function () { img.style.transform = 'scale(1.15)'; img.style.border = '3px solid darkred'; log('img onmouseover'); });
    img.addEventListener('mouseout',  function () { img.style.transform = ''; img.style.border = ''; log('img onmouseout'); });
    img.addEventListener('click', function () { img.style.filter = img.style.filter ? '' : 'grayscale(1)'; log('img onclick'); });
  });
}

/* ---------- 3. Run Task (3.4: час звернення до сторінки) ---------- */
function runTask() {
  var now = new Date(), out = document.getElementById('taskout');
  var lines = [
    'Час звернення до сторінки (завантаження): ' + loadTime.toLocaleString('uk-UA'),
    'Те саме у форматі ISO: ' + loadTime.toISOString(),
    'Поточний час: ' + now.toLocaleString('uk-UA'),
    'З моменту звернення минуло: ' + ((now - loadTime) / 1000).toFixed(1) + ' с',
    'Дата останньої зміни документа (document.lastModified): ' + document.lastModified,
    'Адреса сторінки: ' + location.href
  ];
  if (window.performance && performance.timeOrigin) {
    lines.push('performance.timeOrigin: ' + new Date(performance.timeOrigin).toLocaleString('uk-UA'));
  }
  out.value = lines.join('\n');
}

/* ---------- 5. Пошук регулярними виразами ---------- */
function searchText() {
  var txt = document.getElementById('srctext').value;
  var a = document.getElementById('ch1').value.toLowerCase(), b = document.getElementById('ch2').value.toLowerCase();
  var W = "[\\p{L}'’ʼ-]";
  var words = txt.match(new RegExp(W + '+', 'gu')) || [];
  var re = new RegExp('(?<!' + W + ')' + a + W + '*' + b + '(?!' + W + ')', 'giu');
  var special = txt.match(re) || [];
  var digits = txt.match(/\d/g) || [];
  var ints = txt.match(/(?<![\d.,])\d+(?![\d]|[.,]\d)/g) || [];
  document.getElementById('searchout').value =
    'Кількість слів: ' + words.length + '\n' +
    'Слова, що починаються на «' + a + '» і закінчуються на «' + b + '»: ' + special.length + (special.length ? ' → ' + special.join(', ') : '') + '\n' +
    'Кількість цифр: ' + digits.length + '\n' +
    'Цілі числа: ' + ints.length + (ints.length ? ' → ' + ints.join(', ') : '');
}

/* ---------- 6.15. Array Task ---------- */
function randomArray() {
  var n = 6 + Math.floor(Math.random() * 5), r = [];
  for (var i = 0; i < n; i++) r.push(Math.floor(Math.random() * 19) - 9);
  document.getElementById('arr').value = r.join(', ');
}
function arrayTask() {
  var A = document.getElementById('arr').value.split(/[,;\s]+/).filter(Boolean).map(Number);
  var out = document.getElementById('arrout');
  if (!A.length || A.some(isNaN)) { out.value = 'Помилка: введіть числа через кому.'; return; }
  var sum = 0, prod = 1, even = [], odd = [];
  A.forEach(function (v, i) {
    var pos = i + 1;                     // нумерація позицій з 1
    if (pos % 2 === 0) { sum += v; even.push(v); } else { prod *= v; odd.push(v); }
  });
  out.value = 'Масив A (N = ' + A.length + '): [' + A.join(', ') + ']\n' +
    'Парні позиції (2, 4, ...): [' + even.join(', ') + ']  → сума = ' + sum + '\n' +
    'Непарні позиції (1, 3, ...): [' + odd.join(', ') + ']  → добуток = ' + prod;
}
