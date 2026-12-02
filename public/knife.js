// 刀戰頁:方案 B 即時名額(機器人更新 只有數字)。讀不到就不顯示這一排。
(function () {
  var $ = function (id) { return document.getElementById(id); };
  fetch('https://raw.githubusercontent.com/TMD-runkill/tmd-site/main/public/knife-status.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (s) {
      if (!s.open || !s.rooms) return;
      $('lvUse').textContent = s.busy + ' / ' + s.rooms;
      $('lvWait').textContent = s.wait + ' 人';
      $('lvDay').textContent = s.busy < s.rooms && !s.wait ? '馬上' : Math.ceil((s.wait + 1) / s.rooms * 1.5) + ' 天';
      $('live').hidden = false;
    }).catch(function () {});
})();