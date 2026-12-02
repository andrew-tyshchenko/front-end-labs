'use strict';

// Форма «Get a free Estimate»: перевірка полів і повідомлення без перезавантаження сторінки.
// Дані нікуди не надсилаються (бекенду в роботі немає) — це лише імітація відправлення.
const form = document.getElementById('estimate-form');
const status = document.getElementById('form-status');

function showStatus(text, isError) {
  status.textContent = text;
  status.classList.toggle('is-error', isError);
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = form.elements.name;
  const email = form.elements.email;
  const phone = form.elements.phone;

  // Очищаємо підсвітку помилок з попередньої спроби
  form.querySelectorAll('.is-invalid').forEach(function (field) {
    field.classList.remove('is-invalid');
  });

  const emailValue = email.value.trim();
  const emailOk = emailValue === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

  if (name.value.trim() === '') {
    name.classList.add('is-invalid');
    showStatus('Будь ласка, вкажіть ім’я.', true);
    name.focus();
  } else if (phone.value.trim() === '' && emailValue === '') {
    phone.classList.add('is-invalid');
    email.classList.add('is-invalid');
    showStatus('Вкажіть телефон або email, щоб ми могли з вами зв’язатися.', true);
    phone.focus();
  } else if (!emailOk) {
    email.classList.add('is-invalid');
    showStatus('Перевірте адресу email.', true);
    email.focus();
  } else {
    form.reset();
    showStatus('Дякуємо, заявку надіслано!', false);
  }
});

// Під час редагування прибираємо повідомлення про помилку
form.addEventListener('input', function (event) {
  event.target.classList.remove('is-invalid');
  if (status.classList.contains('is-error')) {
    showStatus('', false);
  }
});
