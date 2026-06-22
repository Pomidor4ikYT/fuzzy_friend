document.addEventListener('DOMContentLoaded', () => {
  const animals = [
    { id:1, name:'Степан', age:'2 роки', breed:'Кролик декоративний', story:'Спокійний, любить, коли гладять.', food:'Сіно, овочі', health:'Вакцинований', personality:'Ручний, лагідний' },
    { id:2, name:'Марта', age:'1 рік', breed:'Кролик карликовий', story:'Енергійна, шукає активних господарів.', food:'Сіно, свіжі овочі', health:'Стерилізована', personality:'Енергійна, стрибуча' },
    { id:3, name:'Піксі', age:'6 місяців', breed:'Мишка декоративна', story:'Швидка, любить колесо.', food:'Зернова суміш, фрукти', health:'Оброблена', personality:'Активна, сором\'язлива' },
    { id:4, name:'Роксі', age:'4 місяці', breed:'Мишка декоративна', story:'Товариська, любить іграшки.', food:'Зерна, горіхи', health:'Вакцинована', personality:'Товариська, допитлива' },
    { id:5, name:'Хома', age:'1 рік', breed:'Хом\'як сирійський', story:'Любить запасати їжу.', food:'Зернова суміш, овочі', health:'Здоровий', personality:'Спокійний, нічний' }
  ];
  const imagePrefix = 'rod';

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