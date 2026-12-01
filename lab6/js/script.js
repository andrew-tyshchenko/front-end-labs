'use strict';

/* Лабораторна робота №6: отримання JSON із https://randomuser.me/api
   за допомогою fetch та promise.

   Варіант 11 (131 mod 20 = 11): рядки 1, 4, 5, 2, 6 таблиці 2 -
   picture, city, country, name, postcode. */

const USERS_COUNT = 5; // скільки користувачів запитуємо в API
const API_URL = 'https://randomuser.me/api/?results=' + USERS_COUNT;

// Обов'язкові поля варіанта 11 (рядки 1, 4, 5, 2, 6 таблиці 2)
const VARIANT_FIELDS = ['picture', 'city', 'country', 'name', 'postcode'];

// Додаткові поля, як у прикладі з методички: стать, e-mail, адреса, вік, телефон.
// Щоб показувати лише поля варіанта, достатньо поставити false.
const SHOW_EXTRA_FIELDS = true;
const EXTRA_FIELDS = ['gender', 'email', 'address', 'age', 'phone'];

// Порядок виведення на картці
const DISPLAY_ORDER = ['picture', 'gender', 'name', 'email', 'address', 'city', 'country', 'postcode', 'age', 'phone'];

const FIELDS_TO_SHOW = DISPLAY_ORDER.filter(function (field) {
  return VARIANT_FIELDS.includes(field) || (SHOW_EXTRA_FIELDS && EXTRA_FIELDS.includes(field));
});

const GENDERS = { male: 'чоловіча', female: 'жіноча' };

// Усі 9 полів таблиці 2: як створити елемент для кожного поля
const RENDERERS = {
  picture: function (user) {
    const img = document.createElement('img');
    img.src = user.picture.large;
    img.alt = 'Фото: ' + fullName(user);
    return img;
  },
  name: function (user) {
    return textRow('Ім\u2019я', fullName(user));
  },
  cell: function (user) {
    return textRow('Мобільний', user.cell);
  },
  city: function (user) {
    return textRow('Місто', user.location.city);
  },
  country: function (user) {
    return textRow('Країна', user.location.country);
  },
  postcode: function (user) {
    // індекс у API буває і числом, і рядком
    return textRow('Поштовий індекс', String(user.location.postcode));
  },
  email: function (user) {
    return textRow('E-mail', user.email);
  },
  phone: function (user) {
    return textRow('Телефон', user.phone);
  },
  gender: function (user) {
    return textRow('Стать', GENDERS[user.gender] || user.gender);
  },
  age: function (user) {
    return textRow('Вік', String(user.dob.age));
  },
  address: function (user) {
    // вулиця й область; місто, країна та індекс виводяться окремими полями варіанта
    const street = user.location.street;
    return textRow('Адреса', street.number + ' ' + street.name + ', ' + user.location.state);
  },
  coordinates: function (user) {
    const c = user.location.coordinates;
    return textRow('Координати', c.latitude + ', ' + c.longitude);
  }
};

function fullName(user) {
  return user.name.title + ' ' + user.name.first + ' ' + user.name.last;
}

// Рядок «Мітка: значення». Текст вставляється через textContent (без innerHTML)
function textRow(label, value) {
  const p = document.createElement('p');
  const labelSpan = document.createElement('span');
  labelSpan.className = 'label';
  labelSpan.textContent = label + ': ';
  p.appendChild(labelSpan);
  p.appendChild(document.createTextNode(value));
  return p;
}

function createCard(user) {
  const card = document.createElement('div');
  card.className = 'card';
  const info = document.createElement('div');
  info.className = 'info';

  FIELDS_TO_SHOW.forEach(function (field) {
    const element = RENDERERS[field](user);
    // картинка йде на всю ширину картки, текстові поля - в блок info
    if (field === 'picture') {
      card.appendChild(element);
    } else {
      info.appendChild(element);
    }
  });

  card.appendChild(info);
  return card;
}

function renderUsers(users) {
  const container = document.getElementById('users');
  container.textContent = ''; // прибираємо попередні картки
  users.forEach(function (user) {
    container.appendChild(createCard(user));
  });
}

const button = document.getElementById('download');
const statusLine = document.getElementById('status');

function setStatus(text, isError) {
  statusLine.textContent = text;
  statusLine.classList.toggle('error', Boolean(isError));
}

function loadUsers() {
  button.disabled = true;
  setStatus('loading...', false);

  fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('сервер відповів кодом ' + response.status);
      }
      return response.json(); // розбір JSON - це теж promise
    })
    .then(function (data) {
      if (!data.results || data.results.length === 0) {
        throw new Error('у відповіді немає даних');
      }
      renderUsers(data.results);
      setStatus('success!', false);
    })
    .catch(function (error) {
      // TypeError від fetch означає, що запит взагалі не вдалося виконати (немає мережі)
      const reason = error instanceof TypeError ? 'не вдалося зв\u2019язатися із сервером' : error.message;
      setStatus('Помилка: ' + reason, true);
    })
    .finally(function () {
      button.disabled = false;
    });
}

button.addEventListener('click', loadUsers);
