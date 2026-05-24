/* ===================================================
   SEMPRE VISÃO FRANCA — Interações
   =================================================== */

// ============ ETHERAL SHADOWS (21st.dev port) ============
// Animate the hueRotate value on each instance's feColorMatrix to create
// the morphing displacement effect.
function animateEtheralShadows() {
  const wraps = document.querySelectorAll('.bg-etheral');
  const instances = [];
  wraps.forEach((w) => {
    const filterId = w.getAttribute('data-filter');
    const filter = document.getElementById(filterId);
    if (!filter) return;
    const cm = filter.querySelector('feColorMatrix[type="hueRotate"]');
    if (!cm) return;
    instances.push({ cm, duration: 2800 + Math.random() * 800, start: null });
  });
  if (!instances.length) return;
  function frame(ts) {
    instances.forEach((inst) => {
      if (inst.start === null) inst.start = ts;
      const elapsed = (ts - inst.start) % inst.duration;
      const value = (elapsed / inst.duration) * 360;
      inst.cm.setAttribute('values', String(value));
    });
    requestAnimationFrame(frame);
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(frame);
  }
}
animateEtheralShadows();

// Ano dinâmico
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll state
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 8) nav.classList.add('is-scrolled');
  else nav.classList.remove('is-scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// FAQ — fecha os outros ao abrir
const faqs = document.querySelectorAll('.faq__item');
faqs.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqs.forEach((other) => {
        if (other !== item) other.removeAttribute('open');
      });
    }
  });
});

// Smooth scroll para anchors (com offset do nav sticky)
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  const href = a.getAttribute('href');
  if (!href || href === '#' || href === '#top') return;
  a.addEventListener('click', (e) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navH = nav.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
    // fecha menu mobile se aberto
    document.body.classList.remove('is-menu-open');
  });
});

// Menu burger mobile — abre overlay simples (toggle nav menu)
const burger = document.getElementById('navBurger');
const navMenu = document.querySelector('.nav__menu');
if (burger && navMenu) {
  burger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-menu-open', open);
  });
}

// Reveal on scroll (suave, sem libs)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.section-head, .svc-card, .doc, .review, .gallery__item, .trust__item, .hero__copy, .hero__visual, .catarata__copy, .catarata__visual, .contact__copy, .contact__map').forEach((el) => {
  el.classList.add('reveal');
  io.observe(el);
});
