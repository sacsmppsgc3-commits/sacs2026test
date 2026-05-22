document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('nav--open');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav--open');
      });
    });
  }

  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      alert('Gracias por contactarnos. Pronto nos comunicaremos contigo.');
      form.reset();
    });
  });
});
