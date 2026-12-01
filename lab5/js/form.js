'use strict';

/* Завдання 1: перевірка даних форми регулярними виразами (варіант 11).
   Формати з таблиці 2: Т - текст, Ч - число. */

const LETTER = "[\\p{L}'’ʼ-]"; // літера, апостроф або дефіс

const RULES = {
  // ТТТТТТ Т.Т.  - прізвище та ініціали
  fullName: {
    label: 'ПІБ',
    regex: new RegExp('^\\p{Lu}' + LETTER + '+\\s\\p{Lu}\\.\\p{Lu}\\.$', 'u'),
    hint: 'Введіть прізвище та дві ініціали, наприклад: Іванов І.І. (крапки додаються автоматично)'
  },
  // (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ
  phone: {
    label: 'Телефон',
    regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
    hint: 'Введіть 10 цифр, формат (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ підставиться сам, наприклад: (099)-123-45-67'
  },
  // ТТТТ - абревіатура факультету (на практиці від 2 до 6 літер: ФПМ, ФІОТ, ФПСПМ)
  faculty: {
    label: 'Факультет',
    regex: /^\p{Lu}{2,6}$/u,
    hint: 'Очікується абревіатура з 2–6 великих літер, наприклад: ФІОТ, ФПМ, ФПСПМ'
  },
  // ЧЧ.ЧЧ.ЧЧЧЧ
  birthDate: {
    label: 'Дата народження',
    regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/,
    hint: 'Очікується формат ДД.ММ.РРРР, наприклад: 01.01.2000',
    extraCheck: isRealDate
  },
  // м. Назва міста
  address: {
    label: 'Адреса',
    regex: new RegExp('^м\\.\\s\\p{Lu}' + LETTER + '*(\\s\\p{L}' + LETTER + '*)*$', 'u'),
    hint: 'Очікується формат «м. Назва», наприклад: м. Київ'
  }
};

// Додаткова перевірка: дата має існувати в календарі (наприклад, не 31.02)
function isRealDate(value) {
  const [day, month, year] = value.split('.').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

/* ---------- Автоформатування полів ---------- */

function capitalizeFirst(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// «тищенко аб» / «Тищенко А Б» / «Тищенко А.Б» -> «Тищенко А.Б.»
function formatFullName(raw) {
  const text = raw.replace(/\s+/g, ' ').replace(/^ /, '');
  const space = text.indexOf(' ');
  if (space === -1) {
    return capitalizeFirst(text); // ще вводиться прізвище
  }
  const surname = capitalizeFirst(text.slice(0, space));
  const initials = Array.from(text.slice(space + 1).replace(/[.\s]/g, '')).slice(0, 2);
  if (initials.length === 0) {
    return surname + ' ';
  }
  return surname + ' ' + initials.map(function (ch) { return ch.toUpperCase() + '.'; }).join('');
}

// Лише цифри -> (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ. Дужка й дефіси з'являються, коли є наступні цифри,
// тому стирання клавішею Backspace працює без «залипання».
function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.indexOf('38') === 0) {
    digits = digits.slice(2); // вставлено номер у форматі +38...
  }
  digits = digits.slice(0, 10);
  if (digits.length === 0) {
    return '';
  }
  let out = '(' + digits.slice(0, 3);
  if (digits.length > 3) { out += ')-' + digits.slice(3, 6); }
  if (digits.length > 6) { out += '-' + digits.slice(6, 8); }
  if (digits.length > 8) { out += '-' + digits.slice(8, 10); }
  return out;
}

function formatFaculty(raw) {
  return raw.replace(/\s/g, '').toUpperCase();
}

const FORMATTERS = {
  fullName: formatFullName,
  phone: formatPhone,
  faculty: formatFaculty
};

// Для ПІБ не форматуємо під час стирання, інакше крапка, яку щойно стерли, одразу повернеться
const SKIP_FORMAT_ON_DELETE = { fullName: true };

function applyFormatter(fieldId, trimFirst) {
  const format = FORMATTERS[fieldId];
  if (!format) {
    return;
  }
  const input = document.getElementById(fieldId);
  const source = trimFirst ? input.value.trim() : input.value;
  const formatted = format(source);
  if (formatted !== input.value) {
    input.value = formatted;
  }
}

function validateField(fieldId) {
  const rule = RULES[fieldId];
  const input = document.getElementById(fieldId);
  const row = input.closest('.field');
  const message = row.querySelector('.error-message');
  applyFormatter(fieldId, true); // нормалізуємо значення перед перевіркою
  const value = input.value.trim();

  let isValid = rule.regex.test(value);
  if (isValid && rule.extraCheck) {
    isValid = rule.extraCheck(value);
  }

  row.classList.toggle('invalid', !isValid);
  message.textContent = isValid ? '' : rule.hint;
  return isValid;
}

// Виведення введених даних в окремому вікні
function showDataInNewWindow(data) {
  const popup = window.open('', 'enteredData', 'width=420,height=360');
  if (!popup) {
    return false; // браузер заблокував спливаюче вікно
  }
  const doc = popup.document;
  doc.title = 'Введені дані';
  const style = doc.createElement('style');
  style.textContent = 'body{font-family:Arial,sans-serif;padding:16px;line-height:1.6}h2{margin-top:0}';
  doc.head.appendChild(style);
  doc.body.textContent = '';
  const heading = doc.createElement('h2');
  heading.textContent = 'Введені дані';
  doc.body.appendChild(heading);
  data.forEach(function (item) {
    const p = doc.createElement('p');
    const b = doc.createElement('b');
    b.textContent = item.label + ': ';
    p.appendChild(b);
    p.appendChild(doc.createTextNode(item.value));
    doc.body.appendChild(p);
  });
  popup.focus();
  return true;
}

// Запасне виведення на сторінці
function showDataOnPage(data) {
  const panel = document.getElementById('result-panel');
  panel.textContent = '';
  const heading = document.createElement('h2');
  heading.textContent = 'Введені дані';
  panel.appendChild(heading);
  data.forEach(function (item) {
    const p = document.createElement('p');
    const b = document.createElement('b');
    b.textContent = item.label + ': ';
    p.appendChild(b);
    p.appendChild(document.createTextNode(item.value));
    panel.appendChild(p);
  });
  panel.hidden = false;
}

const form = document.getElementById('info-form');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // сторінка не перезавантажується

  let allValid = true;
  Object.keys(RULES).forEach(function (fieldId) {
    if (!validateField(fieldId)) {
      allValid = false;
    }
  });

  const panel = document.getElementById('result-panel');
  if (!allValid) {
    panel.hidden = true;
    return;
  }

  const data = Object.keys(RULES).map(function (fieldId) {
    return { label: RULES[fieldId].label, value: document.getElementById(fieldId).value.trim() };
  });
  if (!showDataInNewWindow(data)) {
    showDataOnPage(data);
  }
});

// Під час редагування: прибираємо виділення помилки й форматуємо поле
Object.keys(RULES).forEach(function (fieldId) {
  const input = document.getElementById(fieldId);

  input.addEventListener('input', function (event) {
    const row = input.closest('.field');
    row.classList.remove('invalid');
    row.querySelector('.error-message').textContent = '';

    const isDeleting = typeof event.inputType === 'string' && event.inputType.indexOf('delete') === 0;
    if (isDeleting && SKIP_FORMAT_ON_DELETE[fieldId]) {
      return;
    }
    applyFormatter(fieldId, false);
  });

  // Після виходу з поля остаточно нормалізуємо значення (наприклад, «Іванов І.І» -> «Іванов І.І.»)
  input.addEventListener('blur', function () {
    applyFormatter(fieldId, true);
  });
});
