// 首頁:最新消息(讀 news.json)、大圖輪播。下載和版本由 app.js 負責 這裡不碰。
(function () {
  var $ = function (id) { return document.getElementById(id); }, box = $('newsList'), nm = $('newsModal'), im = $('imgModal'), last;
  function hide() { nm.style.display = im.style.display = 'none'; if (last) last.focus(); }
  function show(n) {
    $('nmTitle').textContent = n.title; $('nmDate').textContent = n.date || ''; $('nmBody').innerHTML = '';
    (n.body || [n.text]).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; $('nmBody').appendChild(li); });
    var a = $('nmLink'); a.style.display = n.link ? '' : 'none'; a.textContent = n.linkText || '前往'; a.href = n.link === 'join' ? '#' : n.link || '#';
    a.onclick = function (e) { last = null; hide(); if (n.link === 'join') { e.preventDefault(); openModal(); } };
    nm.style.display = 'flex'; nm.querySelector('.modal-close').focus();
  }
  fetch('news.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (list) {
    list.filter(function (n) { return !(window.KNIFE_OVER && /knife/.test(n.link || '')); }).slice(0, 6).forEach(function (n) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'n ' + (n.color || 'blue');
      b.innerHTML = '<span class="pic"></span><span class="d"><time></time><strong></strong><span class="tx"></span><span class="more">看內容 <i class="fa-solid fa-arrow-right"></i></span></span>';
      var p = b.querySelector('.pic'), x;
      if (n.img) { x = document.createElement('img'); x.src = n.img; x.alt = ''; } else { x = document.createElement('i'); x.className = (n.icon || 'fa-bullhorn').indexOf('fa-brands') < 0 ? 'fa-solid ' + (n.icon || 'fa-bullhorn') : n.icon; }
      p.appendChild(x);
      [['time', n.date], ['strong', n.title], ['.tx', n.text]].forEach(function (y) { b.querySelector(y[0]).textContent = y[1] || ''; });
      b.onclick = function () { last = b; show(n); }; box.appendChild(b);
    });
  }).catch(function () { $('news').style.display = 'none'; });
  nm.querySelector('.modal-close').onclick = hide; nm.onclick = function (e) { if (e.target === nm) hide(); }; im.onclick = hide;
  addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  [].forEach.call(document.querySelectorAll('.shot'), function (b) { b.onclick = function () { last = b; im.querySelector('img').src = b.getAttribute('data-img'); im.style.display = 'flex'; }; });
  var s = document.querySelectorAll('.slide'), d = document.querySelectorAll('.dots button'), i = 0, t;
  // 刀戰那張:大圖下面換成「看刀戰方案」、停久一點(12/3 使用者:一進官網就看到刀戰)
  function mark() { var st = document.getElementById('top'); if (st && s[i]) st.classList.toggle('k1', s[i].hasAttribute('data-knife-slide')); }
  function go(k) { s[i].classList.remove('on'); d[i].classList.remove('on'); i = k % s.length; s[i].classList.add('on'); d[i].classList.add('on'); mark(); }
  function play() { clearTimeout(t); t = setTimeout(function () { go(i + 1); play(); }, s[i] && s[i].hasAttribute('data-knife-slide') ? 10000 : 5000); }
  mark();
  d.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
})();