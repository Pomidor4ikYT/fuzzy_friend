document.addEventListener('DOMContentLoaded', () => {
  const menuIcon = document.getElementById('menuIcon');
  const sideMenu = document.getElementById('sideMenu');
  const overlay = document.getElementById('overlay');

  if (menuIcon && sideMenu && overlay) {
    function toggleMenu() {
      sideMenu.classList.toggle('active');
      menuIcon.classList.toggle('active');
      overlay.classList.toggle('active');
    }
    menuIcon.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
    document.querySelectorAll('nav a:not(.dropdown-btn)').forEach(link => link.addEventListener('click', toggleMenu));
  }

  // Випадаюче меню в бічній навігації
  const dropdownBtn = document.querySelector('.dropdown-btn');
  const dropdownContainer = document.querySelector('.dropdown-container');
  if (dropdownBtn && dropdownContainer) {
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownContainer.classList.toggle('show-dropdown');
    });
    dropdownContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', toggleMenu);
    });
  }
});