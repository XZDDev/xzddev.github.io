(() => {
  const introKey = 'xzddev-launch-intro-seen';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    if (sessionStorage.getItem(introKey)) return;
    sessionStorage.setItem(introKey, '1');
  } catch (_) {
    return;
  }

  const intro = document.createElement('div');
  intro.className = 'launch-intro';
  intro.setAttribute('role', 'dialog');
  intro.setAttribute('aria-modal', 'true');
  intro.setAttribute('aria-label', 'XZDDev launch introduction');
  intro.innerHTML = `
    <div class="launch-copy">
      <div class="launch-brand"><img class="launch-brand-mark" src="https://github.com/XZDDev.png" alt="XZDDev profile" /><span>XZDDEV</span></div>
      <h1 class="launch-title">LAUNCH SEQUENCE</h1>
      <p class="launch-subtitle">INITIALISING&nbsp; / &nbsp;XZDDEV.UK</p>
    </div>
    <pre class="launch-rain launch-rain--left" aria-hidden="true">01010110
const launch = true;
0x61E7CF
while (ideas) build();
101001101
import future;
001011010
render(signal);
101101001
01010110
const launch = true;
0x61E7CF
while (ideas) build();
101001101
import future;
001011010
render(signal);
101101001</pre>
    <pre class="launch-rain launch-rain--right" aria-hidden="true">0x584A44
010010100
ship(product);
let stars = .infinite
101100011
010010100
ship(product);
let stars = .infinite
101100011
0x584A44
010010100
ship(product);
let stars = .infinite
101100011</pre>
    <div class="rocket-flight" aria-hidden="true">
      <div class="rocket-smoke"><i></i><i></i><i></i><i></i></div>
      <svg class="rocket-svg" viewBox="0 0 100 170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 4C31 23 24 52 24 88v26l26 18 26-18V88C76 52 69 23 50 4Z" fill="#DCEBEA" stroke="#61E7CF" stroke-width="2"/>
        <path d="M24 86 8 107v36l16-11M76 86l16 21v36l-16-11" fill="#74969A" stroke="#61E7CF" stroke-width="2"/>
        <circle cx="50" cy="61" r="12" fill="#09131A" stroke="#61E7CF" stroke-width="3"/>
        <path d="M40 130h20l-10 17-10-17Z" fill="#61E7CF"/>
        <path d="M45 145h10l-5 22-5-22Z" fill="#A7C5FF"/>
      </svg>
      <div class="rocket-fire"></div><div class="launch-sparks"></div>
    </div>
    <div class="launch-status">BUILDING SOMETHING GOOD<div class="launch-progress"></div></div>
    <button class="launch-skip" type="button">SKIP&nbsp; ↗</button>`;

  const finish = () => {
    if (!intro.isConnected) return;
    intro.remove();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown);
  };
  const onKeydown = (event) => {
    if (event.key === 'Escape') finish();
    if (event.key === 'Tab') {
      event.preventDefault();
      intro.querySelector('.launch-skip').focus();
    }
  };

  intro.querySelector('.launch-skip').addEventListener('click', finish);
  document.addEventListener('keydown', onKeydown);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(intro);
  intro.querySelector('.launch-skip').focus();
  window.setTimeout(finish, 15000);
})();
