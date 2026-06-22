document.addEventListener('DOMContentLoaded', () => {
  // Анімація fade-up
  const fadeElements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  fadeElements.forEach(el => observer.observe(el));

  // Обробка форми
  const form = document.getElementById('quickContactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Дякуємо! Ваше повідомлення відправлено.');
      form.reset();
    });
  }
});