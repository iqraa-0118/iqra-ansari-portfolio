const nav = document.getElementById('nav');
const menu = document.querySelector('.menu');
const links = document.getElementById('links');

if (nav) {
  const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (menu) {
  const setMenu = open => {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  };
  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // Highlight the section being read
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.hash === '#' + entry.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
}

// Reveal on scroll
const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('in');
    reveal.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// Cursor light on cards
document.querySelectorAll('.card').forEach(card =>
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  }));

// Contact form (static hosting has no server), so it drafts an email.
const CONTACT_EMAIL = 'iqraansari1408@gmail.com';
const form = document.getElementById('contact-form');

if (form) {
  const status = document.getElementById('form-status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const { name, email, type, message } = Object.fromEntries(new FormData(form));
    const text = `Hi Iqra,\n\n${message}\n\n${name}\n${email}\nEnquiry: ${type}`;
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${type} enquiry from ${name}`)}&body=${encodeURIComponent(text)}`;
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch {}
    status.textContent = `Not sent yet. Send it from your email app. If nothing opened, ${copied ? 'paste the copied message' : 'copy your message'} into an email to ${CONTACT_EMAIL}.`;
  });
}
