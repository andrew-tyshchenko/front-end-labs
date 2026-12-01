// Товари для галереї (завдання 2): 6 позицій.
// PUBLIC_URL потрібен, щоб шляхи працювали і на GitHub Pages (у підкаталозі)
const IMG = process.env.PUBLIC_URL + '/img/';
export const goods = [
  { id: 1, name: 'Яблуко', price: 15, image: IMG + 'apple.svg' },
  { id: 2, name: 'Груша', price: 20, image: IMG + 'pear.svg' },
  { id: 3, name: 'Виноград', price: 25, image: IMG + 'grapes.svg' },
  { id: 4, name: 'Апельсин', price: 18, image: IMG + 'orange.svg' },
  { id: 5, name: 'Лимон', price: 12, image: IMG + 'lemon.svg' },
  { id: 6, name: 'Полуниця', price: 30, image: IMG + 'strawberry.svg' }
];
