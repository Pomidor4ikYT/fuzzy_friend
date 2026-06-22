// js/cats.js
import { catsData } from './shared-data.js'; // якщо використовуєте модулі, але краще просто вставити дані

document.addEventListener('DOMContentLoaded', () => {
  const animals = catsData; // або dogsData, birdsData, rodentsData
  const imagePrefix = 'cat'; // dog, bird, rod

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
      card.innerHTML = `<img src="${getImage(a.id)}" alt="${a.name}">
                        <div class="pet-card-content">
                          <h3>${a.name}</h3>
                          <span class="breed">${a.breed}</span>
                          <div>${a.age}</div>
                        </div>`;
      gallery.appendChild(card);
    });
  }

  function openDetail(id) {
    selected = animals.find(a => a.id === id);
    const detailDiv = document.getElementById('petDetail');
    detailDiv.innerHTML = `<img src="${getImage(selected.id)}">
                           <h2>${selected.name}</h2>
                           <div class="age-badge" style="background:#e3ecd9; padding:6px 20px; border-radius:40px;">${selected.age}</div>
                           <div class="info-grid">
                             <div><b>Порода:</b> ${selected.breed}</div>
                             <div><b>Характер:</b> ${selected.personality}</div>
                             <div><b>Харчування:</b> ${selected.food}</div>
                             <div><b>Здоров'я:</b> ${selected.health}</div>
                             <div style="grid-column:span 2"><b>Історія:</b> ${selected.story}</div>
                           </div>`;
    document.getElementById('petModal').classList.add('show');
  }

  window.closeModal = function() {
    document.getElementById('petModal').classList.remove('show');
  };

  window.openFormModal = function() {
    if (!selected) return;
    document.getElementById('previewPet').innerHTML = `<img src="${getImage(selected.id)}" style="width:70px; border-radius:50%"><span>${selected.name}</span>`;
    document.getElementById('petNameInput').value = selected.name;
    document.getElementById('formModal').classList.add('show');
  };

  window.closeFormModal = function() {
    document.getElementById('formModal').classList.remove('show');
  };

  document.getElementById('openFormBtn').onclick = () => {
    closeModal();
    setTimeout(openFormModal, 300);
  };

  document.getElementById('meetForm').onsubmit = (e) => {
    e.preventDefault();
    if (!document.getElementById('agree').checked) { alert('Погодьтесь з правилами'); return; }
    const time = document.getElementById('meetTime').value;
    if (time) {
      let h = parseInt(time.split(':')[0]);
      if (!((h>=10 && h<=13) || (h>=14 && h<=18))) { alert('Час має бути 10-13 або 14-18'); return; }
    }
    alert(`Дякуємо! Заявка на зустріч із ${selected.name} прийнята.`);
    closeFormModal();
  };

  renderGallery();
});