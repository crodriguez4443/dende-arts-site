// Microinteracciones del rediseño: entrada al hacer scroll, parallax del hero,
// inclinación 3D, botones magnéticos y "pop" del contador del carrito.
// Todo se apaga con prefers-reduced-motion y en pantallas táctiles.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => !reduced() && !window.matchMedia('(hover: none)').matches;

function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('.dd-reveal');
  if (!els.length || reduced() || !('IntersectionObserver' in window)) return;
  document.body.classList.add('dd-js');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
  );
  els.forEach((el) => io.observe(el));
}

function initParallax() {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      if (!fine()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
    });
  });
  if (reduced()) return;
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        document.body.style.setProperty('--py', String(Math.round(window.scrollY)));
        ticking = false;
      });
    },
    { passive: true },
  );
}

function initTilt() {
  document.querySelectorAll<HTMLElement>('.dd-tilt').forEach((w) => {
    const body = w.querySelector<HTMLElement>('.dd-tilt__body');
    const glare = w.querySelector<HTMLElement>('.dd-pcard__glare');
    if (!body) return;
    w.addEventListener('mousemove', (e) => {
      if (!fine()) return;
      const r = w.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      body.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
      body.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
      if (glare) {
        glare.style.setProperty('--gx', (x * 100).toFixed(0) + '%');
        glare.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
        glare.style.setProperty('--go', '1');
      }
    });
    w.addEventListener('mouseleave', () => {
      body.style.setProperty('--rx', '0deg');
      body.style.setProperty('--ry', '0deg');
      if (glare) glare.style.setProperty('--go', '0');
    });
  });
}

function initMagnetic() {
  document.querySelectorAll<HTMLElement>('.hm-mag').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      if (!fine()) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * 0.14).toFixed(1)}px ${(dy * 0.22).toFixed(1)}px`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.translate = '0 0';
    });
  });
}

function initCartBump() {
  const count = document.querySelector<HTMLElement>('.hm-cart .cart-count');
  if (!count || !('MutationObserver' in window)) return;
  let last = count.textContent;
  new MutationObserver(() => {
    if (count.textContent === last) return;
    last = count.textContent;
    count.classList.remove('bump');
    void count.offsetWidth;
    count.classList.add('bump');
  }).observe(count, { childList: true, characterData: true, subtree: true });
}

initReveal();
initParallax();
initTilt();
initMagnetic();
initCartBump();
