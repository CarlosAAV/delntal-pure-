/* =====================
   MENÚ HAMBURGUESA (MÓVIL)
   ===================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
});

// Cerrar el menú al hacer click fuera
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

/* =====================
   SCROLL SUAVE AL ANCLAR
   ===================== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      mobileMenu.classList.remove('open');
    }
  });
});

/* =====================
   ANIMACIÓN AL HACER SCROLL
   ===================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.service-card, .why-item, .stat-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Estilos para la animación (se inyectan desde JS para no ensuciar el CSS)
const style = document.createElement('style');
style.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

/* =====================
   BOTONES CTA — ALERTA DE DEMO
   ===================== */
const alertDemo = (msg) => alert(msg);

document.getElementById('btnNav')?.addEventListener('click', () =>
  alertDemo('📅 Aquí iría tu sistema de reservas (Calendly, formulario, etc.)')
);

document.getElementById('btnHero')?.addEventListener('click', () =>
  alertDemo('📅 Redirigir al formulario de reserva o número de WhatsApp.')
);

document.getElementById('btnCta')?.addEventListener('click', () =>
  alertDemo('📅 Redirigir al formulario de reserva o número de WhatsApp.')
);

document.getElementById('btnCall')?.addEventListener('click', () => {
  window.location.href = 'tel:+56912345678';
});
