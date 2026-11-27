(() => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#download-cards .card');
  const copyButtons = document.querySelectorAll('.copy-btn');
  const downloadButtons = document.querySelectorAll('.download-trigger');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.filter;
      filterButtons.forEach((btn) => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      cards.forEach((card) => {
        const matches = target === 'all' || card.dataset.platform === target;
        card.hidden = !matches;
      });
    });
  });

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const originalText = button.textContent;
        button.textContent = 'Copied';
        showToast('SHA-256 checksum copied to clipboard.');
        setTimeout(() => {
          button.textContent = originalText;
        }, 1500);
      } catch {
        showToast('Clipboard access unavailable. Copy the checksum manually.');
      }
    });
  });

  downloadButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const pkg = button.dataset.package || 'package';
      showToast(`Template placeholder: link "${pkg}" to your hosted release file.`);
    });
  });
})();
