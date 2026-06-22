document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('mainForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!document.getElementById('agree').checked) { alert('Будь ласка, погодьтесь з правилами'); return; }
    let time = document.getElementById('time').value;
    if (time) {
      let h = parseInt(time.split(':')[0]);
      if (!((h>=10 && h<=13) || (h>=14 && h<=18))) { alert('Час має бути 10:00-13:00 або 14:00-18:00'); return; }
    }
    alert('Дякуємо! Ваша заявка прийнята. Ми зв\'яжемося з вами.');
    form.reset();
  });
});