/* 首页快速入口：算法实验室 · 机器学习闯关实验室 */
(function () {
  'use strict';
  if (!document.body) return;
  // 只在首页插入（路径为 / 或 /index.html）
  var p = location.pathname;
  if (p !== '/' && p !== '/index.html') return;
  // 已有则不重复插入
  if (document.querySelector('.game-quick-entry')) return;

  var siteTitle = document.getElementById('site-title');
  if (!siteTitle) return;

  var a = document.createElement('a');
  a.href = '/game/ml-algorithm-game.html';
  a.className = 'game-quick-entry';
  a.innerHTML = '<i class="fas fa-cube"></i> 算法实验室 · 机器学习闯关';
  a.setAttribute('style',
    'display:flex;align-items:center;gap:8px;width:max-content;margin:22px auto 0;padding:11px 26px;' +
    'background:linear-gradient(135deg,#22d3ee,#2dd4bf);color:#04121a;border-radius:30px;' +
    'font-size:14px;font-weight:600;letter-spacing:.5px;text-decoration:none;' +
    'box-shadow:0 6px 22px rgba(34,211,238,.35);transition:.25s');
  a.onmouseover = function () {
    this.style.transform = 'translateY(-2px)';
    this.style.boxShadow = '0 10px 30px rgba(34,211,238,.5)';
  };
  a.onmouseout = function () {
    this.style.transform = 'none';
    this.style.boxShadow = '0 6px 22px rgba(34,211,238,.35)';
  };

  siteTitle.insertAdjacentElement('afterend', a);
})();
