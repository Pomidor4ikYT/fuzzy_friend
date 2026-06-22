document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  let current = 0;

  function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    current = index;
  }

  window.nextSlide = () => showSlide((current + 1) % slides.length);
  window.prevSlide = () => showSlide((current - 1 + slides.length) % slides.length);

  setInterval(() => nextSlide(), 5000);
});