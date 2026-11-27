(() => {
  const hero = document.getElementById('hero');
  const remixBtn = document.getElementById('remix-bg-btn');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const stashCards = document.querySelectorAll('#stash-grid .stash-card');
  const hypeButtons = document.querySelectorAll('.hype-btn');
  const peekButtons = document.querySelectorAll('.open-preview');
  const rollQuestBtn = document.getElementById('roll-quest-btn');
  const questOutput = document.getElementById('quest-output');
  const shoutoutForm = document.getElementById('shoutout-form');
  const notesBoard = document.getElementById('notes-board');
  const toast = document.getElementById('toast');

  const bgModes = ['split', 'stripes', 'diagonal'];
  let bgIndex = 0;
  let toastTimer = null;

  const sideQuests = [
    'Build a tiny webpage with only 1 button and make it do something wildly dramatic.',
    'Draw your favorite snack using nothing but HTML divs and pure CSS.',
    'Make a fake movie poster using only white, black, and yellow.',
    'Write a 30-second chiptune beat and loop it while you clean your desk.',
    'Redesign the most boring app you use today to look like a punk zine.',
    'Challenge a friend to a 3-round best-of-five click speed duel.'
  ];

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  if (remixBtn && hero) {
    remixBtn.addEventListener('click', () => {
      bgIndex = (bgIndex + 1) % bgModes.length;
      const nextMode = bgModes[bgIndex];
      hero.dataset.bgMode = nextMode;
      showToast(`Background switched to ${nextMode.toUpperCase()} mode!`);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.filter;
      filterButtons.forEach((btn) => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      stashCards.forEach((card) => {
        const matches = target === 'all' || card.dataset.category === target;
        card.hidden = !matches;
      });
    });
  });

  hypeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const countEl = button.querySelector('.hype-count');
      if (!countEl) return;
      const next = Number(countEl.textContent || '0') + 1;
      countEl.textContent = String(next);
      showToast('Hype boosted!');
    });
  });

  peekButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const title = button.dataset.title || 'This drop';
      showToast(`${title} is ready to customize with your own link!`);
    });
  });

  if (rollQuestBtn && questOutput) {
    rollQuestBtn.addEventListener('click', () => {
      const current = questOutput.textContent.trim();
      const choices = sideQuests.filter((q) => q !== current);
      const picked = choices[Math.floor(Math.random() * choices.length)];
      questOutput.textContent = picked;
    });
  }

  if (shoutoutForm && notesBoard) {
    let toggleColor = false;
    shoutoutForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('shout-name');
      const msgInput = document.getElementById('shout-msg');
      const handle = nameInput.value.trim().replace(/^@+/, '');
      const message = msgInput.value.trim();
      if (!handle || !message) return;

      const note = document.createElement('article');
      note.className = `note-card ${toggleColor ? 'note-yellow' : 'note-white'}`;
      toggleColor = !toggleColor;

      const p = document.createElement('p');
      p.className = 'note-body';
      p.textContent = `"${message}"`;

      const author = document.createElement('span');
      author.className = 'note-author';
      author.textContent = `@${handle}`;

      note.append(p, author);
      notesBoard.prepend(note);
      shoutoutForm.reset();
      showToast('Pinned your note to the wall!');
    });
  }
})();
