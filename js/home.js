document.addEventListener('DOMContentLoaded', () => {
  // Анімація при скролі
  const animatedElements = document.querySelectorAll('.fade-up, .scale-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  animatedElements.forEach(el => observer.observe(el));

  // Затримки для карток
  const cards = document.querySelectorAll('.card, .testimonial-card, .feature, .stat-item');
  cards.forEach((el, idx) => { el.style.transitionDelay = `${idx * 0.05}s`; });

  // Логіка для кнопки "До всіх тварин"
  const dropdownBtn = document.getElementById('animalDropdownBtn');
  const categoryButtons = document.getElementById('categoryButtons');
  
  if (dropdownBtn && categoryButtons) {
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // Анімація зникнення кнопки
      dropdownBtn.style.transition = 'all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
      dropdownBtn.style.opacity = '0';
      dropdownBtn.style.transform = 'scale(0.8)';
      
      // Через 200ms ховаємо кнопку і показуємо категорії
      setTimeout(() => {
        dropdownBtn.style.display = 'none';
        categoryButtons.classList.add('show');
      }, 200);
    });
  }
});