(function () {
  const saved = localStorage.getItem('portfolio_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  window.addEventListener('DOMContentLoaded', function () {
    const themeBtn = document.getElementById('themeToggle');
    const menuBtn = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    function syncLabel(theme) {
      if (themeBtn) {
        themeBtn.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
      }
    }

    syncLabel(saved);

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('portfolio_theme', next);
        syncLabel(next);
      });
    }

    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }
  });
})();
