(() => {
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  const previewVideos = document.querySelectorAll('.preview-video');

  function closeAllDropdowns(exceptItem = null) {
    dropdownItems.forEach((item) => {
      if (item === exceptItem) return;
      item.classList.remove('is-open');
      const trigger = item.querySelector('.dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const willOpen = !primaryNav.classList.contains('is-open');
      primaryNav.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      if (!willOpen) closeAllDropdowns();
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    // Allow hover open on desktop pointers while keeping click toggle reliable
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 860) {
        closeAllDropdowns(item);
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth > 860) {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close mobile nav & dropdowns when a menu link is chosen
  if (primaryNav) {
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeAllDropdowns();
        primaryNav.classList.remove('is-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) {
      closeAllDropdowns();
      if (primaryNav) primaryNav.classList.remove('is-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllDropdowns();
      if (primaryNav) primaryNav.classList.remove('is-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Keep preview videos strictly inline and never fullscreen
  previewVideos.forEach((video) => {
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.addEventListener('webkitbeginfullscreen', (event) => {
      event.preventDefault();
    });
  });
})();
