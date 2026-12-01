// 首頁:最新消息(讀 news.json)、大圖輪播。下載和版本由 app.js 負責,這裡不碰。
(function () {
  var box = document.getElementById('newsList');
  fetch('news.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (list) {
    list.slice(0, 6).forEach(function (n) {
      var a = document.createElement('article'); a.className = 'n ' + (n.color || 'blue');
      a.innerHTML = '<div class="pic"><b></b><span></span></div><div class="d"><h3></h3><time></time><p></p></div>';
      [['.pic b', n.big], ['.pic span', n.small], ['h3', n.title], ['time', n.date], ['p', n.text]].forEach(function (x) { a.querySelector(x[0]).textContent = x[1] || ''; });
      box.appendChild(a);
    });
  }).catch(function () { document.getElementById('news').style.display = 'none'; });

  var s = document.querySelectorAll('.slide'), d = document.querySelectorAll('.dots button'), i = 0, t;
  function go(k) { s[i].classList.remove('on'); d[i].classList.remove('on'); i = k % s.length; s[i].classList.add('on'); d[i].classList.add('on'); }
  function play() { clearInterval(t); t = setInterval(function () { go(i + 1); }, 5000); }
  d.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
})();