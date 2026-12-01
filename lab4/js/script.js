'use strict';

/* ---------- Завдання 1: зміна кольорів при кліку ---------- */

// Кожна схема - пара «колір фону / колір тексту».
// При кожному наступному кліку схеми змінюються по черзі.
const SCHEMES_ITEM_2 = [
  { bg: '#ffd166', color: '#1b263b' },
  { bg: '#1b263b', color: '#ffd166' }
];
const SCHEMES_ITEM_3 = [
  { bg: '#06d6a0', color: '#073b4c' },
  { bg: '#073b4c', color: '#06d6a0' }
];

function applyNextScheme(element, schemes) {
  const clicks = Number(element.dataset.clicks || 0);
  const scheme = schemes[clicks % schemes.length];
  element.style.backgroundColor = scheme.bg;
  element.style.color = scheme.color;
  element.dataset.clicks = String(clicks + 1);
}

// Елемент №2 = (131 mod 10) + 1: доступ через getElementById()
document.getElementById('item-2').addEventListener('click', function () {
  const element = document.getElementById('item-2');
  applyNextScheme(element, SCHEMES_ITEM_2);
});

// Наступний елемент (№3): доступ через querySelector()
document.querySelector('.item-3').addEventListener('click', function () {
  const element = document.querySelector('.item-3');
  applyNextScheme(element, SCHEMES_ITEM_3);
});

/* ---------- Завдання 2: кнопки роботи із зображенням ---------- */

const SCALE_STEP = 1.2;
const MIN_WIDTH = 50;
const MAX_WIDTH = 2000;

const gallery = document.getElementById('gallery');
// Зразок для кнопки «Додати»: копія початкового посилання із зображенням
const template = gallery.querySelector('a').cloneNode(true);

function getLastImage() {
  const images = gallery.querySelectorAll('img');
  return images.length > 0 ? images[images.length - 1] : null;
}

function refreshButtons() {
  const hasImage = getLastImage() !== null;
  document.getElementById('btn-increase').disabled = !hasImage;
  document.getElementById('btn-decrease').disabled = !hasImage;
  document.getElementById('btn-remove').disabled = !hasImage;
}

function resizeLastImage(factor) {
  const image = getLastImage();
  if (!image) {
    return;
  }
  const width = image.getBoundingClientRect().width * factor;
  image.style.width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(width))) + 'px';
}

// Додати: нова копія зображення в кінець галереї
document.getElementById('btn-add').addEventListener('click', function () {
  gallery.appendChild(template.cloneNode(true));
  refreshButtons();
});

// Збільшити / зменшити останнє зображення
document.getElementById('btn-increase').addEventListener('click', function () {
  resizeLastImage(SCALE_STEP);
});
document.getElementById('btn-decrease').addEventListener('click', function () {
  resizeLastImage(1 / SCALE_STEP);
});

// Видалити останнє зображення
document.getElementById('btn-remove').addEventListener('click', function () {
  const image = getLastImage();
  if (image) {
    image.closest('a').remove();
  }
  refreshButtons();
});

refreshButtons();
