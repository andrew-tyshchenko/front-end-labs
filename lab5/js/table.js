'use strict';

/* Завдання 2: таблиця 6x6, варіант 1.
   mouseenter - випадковий колір, click - колір з палітри,
   dblclick - зміна кольору рядка, у якому знаходиться комірка. */

const SIZE = 6;
const grid = document.getElementById('grid');
const picker = document.getElementById('color-picker');
const cells = []; // cells[рядок][стовпець]

// Постійний колір комірки (його зберігаємо, щоб після наведення повернути)
function setColor(cell, color) {
  cell.dataset.color = color;
  cell.style.backgroundColor = color;
}

function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return 'hsl(' + hue + ', 75%, 65%)'; // світлі кольори, щоб цифри читались
}

// Побудова таблиці: комірки нумеруються від 1 до 36 по рядках
let number = 1;
for (let r = 0; r < SIZE; r++) {
  const row = grid.insertRow();
  cells.push([]);
  for (let c = 0; c < SIZE; c++) {
    const cell = row.insertCell();
    cell.textContent = String(number++);
    cell.dataset.row = String(r);
    cell.dataset.col = String(c);
    cells[r].push(cell);

    // Наведення: тимчасовий випадковий колір
    cell.addEventListener('mouseenter', function () {
      cell.style.backgroundColor = randomColor();
    });
    // Курсор пішов: повертаємо збережений колір
    cell.addEventListener('mouseleave', function () {
      cell.style.backgroundColor = cell.dataset.color || '';
    });
    // Click: колір, обраний у палітрі
    cell.addEventListener('click', function () {
      setColor(cell, picker.value);
    });
    // dblClick (варіант 1): зміна кольору відповідного рядка
    cell.addEventListener('dblclick', function () {
      const rowIndex = Number(cell.dataset.row);
      cells[rowIndex].forEach(function (rowCell) {
        setColor(rowCell, picker.value);
      });
    });
  }
}
