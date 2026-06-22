document.addEventListener('DOMContentLoaded', () => {
  const animals = [
    { id:1, name:'Рекс', age:'3 роки', breed:'Німецька вівчарка', story:'Знайдений на вулиці, дуже розумний.', food:'Сухий корм, яловичина', health:'Вакцинований', personality:'Активний, добре дресирується' },
    { id:2, name:'Бім', age:'2 роки', breed:'Лабрадор', story:'Переїзд господарів, добрий та грайливий.', food:'Вологий корм, риба', health:'Здоровий', personality:'Лагідний, любить дітей' },
    { id:3, name:'Джек', age:'4 роки', breed:'Джек-рассел-тер’єр', story:'Енергійний песик шукає активних людей.', food:'Сухий корм, курка', health:'Вакцинований', personality:'Веселий, потребує уваги' },
    { id:4, name:'Лора', age:'1.5 роки', breed:'Золотистий ретрівер', story:'Ніжна дівчинка чекає на родину.', food:'Натуральна їжа', health:'Стерилізована', personality:'Спокійна, віддана' },
    { id:5, name:'Граф', age:'5 років', breed:'Доберман', story:'Хороші охоронні якості, лагідний з родиною.', food:'Сухий преміум', health:'Кастрований', personality:'Впевнений, розумний' },
    { id:6, name:'Міла', age:'6 місяців', breed:'Дворняжка', story:'Народилася в притулку, весела.', food:'Вологий корм для цуценят', health:'Вакцинована', personality:'Грайлива, допитлива' },
    { id:7, name:'Барон', age:'7 років', breed:'Ротвейлер', story:'Спокійний охоронець.', food:'Сухий корм', health:'Здоровий', personality:'Врівноважений' },
    { id:8, name:'Злата', age:'2 роки', breed:'Хаскі', story:'Блакитні очі, потребує простору.', food:'Сухий корм, риба', health:'Вакцинована', personality:'Енергійна, незалежна' },
    { id:9, name:'Чарлі', age:'4 роки', breed:'Мопс', story:'Кумедний песик, ідеальний для квартири.', food:'Спеціальний корм', health:'Схильність до алергії', personality:'Ласкавий, спокійний' }
  ];
  const imagePrefix = 'dog';

  function getImage(id) { return `assets/images/${imagePrefix}${id}.jpg`; }
  let selected = null;

  function renderGallery() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    gallery.innerHTML = '';
    animals.forEach(a => {
      const card = document.createElement('div');
      card.className = 'pet-card';
      card.onclick = () => openDetail(a.id);
      card.innerHTML = `<img src="${getImage(a.id)}" alt="${a.name}"><div class="pet-card-content"><h3>${a.name}</h3><span class="breed">${a.breed}</span><div>${a.age}</div></div>`;
      gallery.appendChild(card);
    });
  }

  function openDetail(id) {
    selected = animals.find(a => a.id === id);
    document.getElementById('petDetail').innerHTML = `<img src="${getImage(selected.id)}"><h2>${selected.name}</h2><div style="background:#e3ecd9; padding:6px 20px; border-radius:40px; margin:10px 0;">${selected.age}</div><div class="info-grid"><div><b>Порода:</b> ${selected.breed}</div><div><b>Характер:</b> ${selected.personality}</div><div><b>Харчування:</b> ${selected.food}</div><div><b>Здоров'я:</b> ${selected.health}</div><div style="grid-column:span 2"><b>Історія:</b> ${selected.story}</div></div>`;
    document.getElementById('petModal').classList.add('show');
  }

  window.closeModal = () => document.getElementById('petModal').classList.remove('show');
  window.openFormModal = () => {
    if(!selected) return;
    document.getElementById('previewPet').innerHTML = `<img src="${getImage(selected.id)}" style="width:70px; border-radius:50%"><span>${selected.name}</span>`;
    document.getElementById('petNameInput').value = selected.name;
    document.getElementById('formModal').classList.add('show');
  };
  window.closeFormModal = () => document.getElementById('formModal').classList.remove('show');
  document.getElementById('openFormBtn').onclick = () => { closeModal(); setTimeout(openFormModal, 300); };
  document.getElementById('meetForm').onsubmit = (e) => {
    e.preventDefault();
    if(!document.getElementById('agree').checked) { alert('Погодьтесь з правилами'); return; }
    let time = document.getElementById('meetTime').value;
    if(time) { let h = parseInt(time.split(':')[0]); if(!((h>=10 && h<=13)||(h>=14 && h<=18))) { alert('Час має бути 10-13 або 14-18'); return; } }
    alert(`Дякуємо! Заявка на зустріч із ${selected.name} прийнята. Ми зв'яжемося з вами.`);
    closeFormModal();
  };
  renderGallery();
});