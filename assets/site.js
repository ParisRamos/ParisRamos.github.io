(function () {
  // 1. Barra de progreso de lectura (GPU scaleX)
  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    let ticking = false;

    function updateProgress() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateProgress();
  }

  // 2. Menú móvil lateral accesible
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.setAttribute('aria-expanded', 'false');

  function openMenu() {
    mobileMenu.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeMenu(restoreFocus) {
    if (mobileMenu.classList.contains('hidden')) return;
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
    menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      menuBtn.focus();
    }
  }

  menuBtn.addEventListener('click', openMenu);
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      closeMenu(true);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu(false);
    });
  });

  mobileMenu.addEventListener('click', function (e) {
    if (e.target === mobileMenu) {
      closeMenu(true);
    }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      closeMenu(true);
    }
  });
})();
