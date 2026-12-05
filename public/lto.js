// 刀戰限時活動:每頁最上面的倒數橫幅 + 刀戰頁的大倒數。
// 12/28 00:00 活動結束後:官網上所有刀戰的東西自動消失(橫幅、選單、首頁輪播、下載卡片、最新消息、同意書段落),刀戰頁導回首頁。
// 這個檔要放在 home.js 前面載入(輪播和最新消息要先拿掉刀戰再開始)。
(function () {
  var stop = new Date('2026-12-27T00:00:00+08:00'), end = new Date('2026-12-28T00:00:00+08:00');
  var now0 = new Date();
  // 方案 B 開放登記時間(12/2 定 12/7 20:00;12/5 使用者提早到 12/5 15:30),時間到「開放登記」的標籤自動拿掉
  if (now0 >= new Date('2026-12-05T15:30:00+08:00')) [].forEach.call(document.querySelectorAll('[data-bwait]'), function (e) { e.remove(); });
  window.KNIFE_OVER = now0 >= end;
  if (window.KNIFE_OVER) {
    if (/knife\.html/.test(location.pathname)) { location.replace('index.html'); return; }
    [].forEach.call(document.querySelectorAll('[data-knife]'), function (e) { e.remove(); });
    var ks = document.querySelector('[data-knife-slide]');
    if (ks) {
      var all = [].slice.call(document.querySelectorAll('.slide')), k = all.indexOf(ks), dots = document.querySelectorAll('.dots button');
      ks.remove(); if (dots[k]) dots[k].remove();
      var s = document.querySelector('.slide'), d = document.querySelector('.dots button');
      if (s) s.classList.add('on'); if (d) d.classList.add('on');
    }
    var bar0 = document.getElementById('lto'); if (bar0) bar0.remove();
    return;
  }
  var bar = document.getElementById('lto'), cd = document.getElementById('ltCd'), $ = function (id) { return document.getElementById(id); };
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var now = new Date(), sold = now >= stop, left = Math.max(0, (sold ? end : stop) - now);
    if (now >= end) { location.reload(); return; }
    var d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
    if (bar) { bar.hidden = false; cd.textContent = (sold ? '已停止購買・活動結束倒數 ' : '停止購買倒數 ') + d + ' 天 ' + two(h) + ':' + two(m) + ':' + two(s); }
    if ($('cdD')) {
      $('cdD').textContent = d; $('cdH').textContent = two(h); $('cdM').textContent = two(m); $('cdS').textContent = two(s);
      if (sold) $('kcdT').textContent = '已停止購買・活動 12/28 00:00 結束 還有';
    }
  }
  tick(); setInterval(tick, 1000);
})();
