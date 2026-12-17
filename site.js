// 跟随系统浅色 / 深色；复制安装命令和给 Agent 的那句话。
(function () {
  var root = document.documentElement, media = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() { root.dataset.theme = media.matches ? 'dark' : 'light'; }
  apply();
  if (media.addEventListener) media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    // 每个复制按钮复制自己所在块（data-copy-box）里的正文（data-copy-text）；命令行去掉行首的 $ 提示符
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy-box] .copy'), function (btn) {
      var label = btn.textContent;
      btn.addEventListener('click', function () {
        var box = btn.closest('[data-copy-box]'), source = box && box.querySelector('[data-copy-text]');
        var text = source ? source.textContent.replace(/^\$ /gm, '') : '';
        var done = function (msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = label; }, 2000); };
        if (text && navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(btn.dataset.copied); }, function () { done(btn.dataset.failed); });
        else done(btn.dataset.failed);
      });
    });
  });
})();
