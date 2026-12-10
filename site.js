// 跟随系统浅色 / 深色；复制安装命令。
(function () {
  var root = document.documentElement, media = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() { root.dataset.theme = media.matches ? 'dark' : 'light'; }
  apply();
  if (media.addEventListener) media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.copy');
    if (!btn) return;
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var text = Array.prototype.map.call(document.querySelectorAll('.code code'), function (c) { return c.textContent; }).join('').replace(/^\$ /gm, '');
      var done = function (msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = label; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(btn.dataset.copied); }, function () { done(btn.dataset.failed); });
      else done(btn.dataset.failed);
    });
  });
})();
