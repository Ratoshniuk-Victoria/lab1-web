/* Лабораторна №9: бібліотека аудіо- та відеоресурсів */
function $(id) { return document.getElementById(id); }
function playAudio() {
  var a = $('mypl'), v = $('myVideo1');
  a.src = 'media/' + $('issel').value; a.play(); v.pause();
  $('nowplaying').textContent = 'Зараз грає: ' + $('issel').selectedOptions[0].text;
}
function setVideo() {
  var v = $('myVideo1'), a = $('mypl'), name = $('is_v_sel').value;      // name: clip1 / clip2
  v.poster = 'media/poster' + name.slice(-1) + '.jpg';
  v.innerHTML = '<source src="media/' + name + '.mp4" type=\'video/mp4; codecs="avc1.42E01E, mp4a.40.2"\'>' +
                '<source src="media/' + name + '.webm" type=\'video/webm; codecs="vp8, vorbis"\'>' +
                'Тег video не підтримується вашим браузером. <a href="media/' + name + '.mp4">Завантажити відео</a>.';
  v.load(); a.pause();
}
function playVideo() { setVideo(); $('myVideo1').play(); }
function setVolume(val) { $('mypl').volume = val; $('myVideo1').volume = val; $('volout').value = Math.round(val * 100) + '%'; }
function stopAll() { ['mypl', 'myVideo1'].forEach(function (id) { $(id).pause(); $(id).currentTime = 0; }); }
function applyOptions() {
  var f = document.forms['libform'];
  $('mypl').loop = f.elements['loop'].checked;
  $('myVideo1').loop = f.elements['loop'].checked;
  $('mypl').muted = $('myVideo1').muted = f.elements['muted'].checked;
}
function checkVideo() {
  var r = $('checkVideoResult'), t = document.createElement('video');
  if (!(t.canPlayType)) { r.textContent = 'Вибачте. Не підтримує.'; return; }
  var ogg = t.canPlayType('video/ogg; codecs="theora, vorbis"'),
      h264 = t.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"'),
      webm = t.canPlayType('video/webm; codecs="vp8, vorbis"');
  function s(x) { return x === 'probably' ? 'так' : (x === 'maybe' ? 'частково' : 'ні'); }
  r.innerHTML = 'Ogg/Theora: <b>' + s(ogg) + '</b>; H.264/MP4: <b>' + s(h264) + '</b>; WebM/VP8: <b>' + s(webm) + '</b>';
}
window.addEventListener('load', function () { setVideo(); setVolume(0.8); });
