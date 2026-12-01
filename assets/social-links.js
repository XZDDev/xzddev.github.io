(() => {
  const root = document.createElement('aside');
  root.className = 'social-float';
  root.setAttribute('aria-label', 'Follow XZDDev on social media');
  root.innerHTML = `
    <div class="social-float__panel" id="socialLinksPanel" hidden>
      <p class="social-float__title">Follow along</p>
      <nav class="social-float__links" aria-label="Social media links">
        <a href="https://discord.gg/MBNGsqhmhA" target="_blank" rel="noopener noreferrer">Discord</a>
        <a href="https://x.com/xzddev?s=11" target="_blank" rel="noopener noreferrer">X · XZDDev</a>
        <a href="https://x.com/2worlds1quest?s=11" target="_blank" rel="noopener noreferrer">X · 2 Worlds 1 Quest</a>
      </nav>
    </div>
    <button class="social-float__toggle" type="button" aria-expanded="false" aria-controls="socialLinksPanel">Follow</button>
  `;

  document.body.append(root);

  const toggle = root.querySelector('.social-float__toggle');
  const panel = root.querySelector('.social-float__panel');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', (event) => {
    if (!root.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.focus();
    }
  });
})();
