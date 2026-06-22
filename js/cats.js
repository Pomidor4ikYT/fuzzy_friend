document.addEventListener('DOMContentLoaded', () => {
  const animals = [
    { id:1, name:'Мурчик', age:'2 роки', breed:'Дворовий', story:'Знайдений біля під’їзду.', food:'Сухий корм, курка', health:'Вакцинований', personality:'Грайливий, лагідний' },
    { id:2, name:'Сніжок', age:'5 міс', breed:'Сіамський', story:'Народився в притулку.', food:'Вологий корм', health:'Здоровий', personality:'Енергійний' },
    { id:3, name:'Барсик', age:'3 роки', breed:'Британський', story:'Залишився без дому.', food:'Сухий преміум', health:'Вакцинований', personality:'Спокійний' },
    { id:4, name:'Луна', age:'1 рік', breed:'Мейн-кун', story:'Складні обставини.', food:'Натуралка', health:'Здорова', personality:'Розумна' },
    { id:5, name:'Том', age:'4 роки', breed:'Шотландський', story:'Шукає затишок.', food:'Сухий', health:'Кастрований', personality:'Лагідний' },
    { id:6, name:'Мія', age:'6 років', breed:'Персидська', story:'Літня жінка не змогла тримати.', food:'Вологий', health:'Риніт', personality:'Спокійна' },
    { id:7, name:'Соня', age:'8 років', breed:'Дворова', story:'Викинута на вулицю.', food:'Будь-який', health:'Артрит', personality:'Мудра' },
    { id:8, name:'Рижик', age:'10 років', breed:'Дворовий', story:'Вуличний ветеран.', food:'Для літніх', health:'Здоровий', personality:'Невибагливий' },
    { id:9, name:'Кітті', age:'7 років', breed:'Сибірська', story:'Врятована з підвалу.', food:'Сухий, яловичина', health:'Стерилізована', personality:'Незалежна' },
    { id:10, name:'Фелікс', age:'9 років', breed:'Абісинська', story:'Переїзд господарів.', food:'Преміум', health:'Здоровий', personality:'Говіркий' }
  ];
  const imagePrefix = 'cat';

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