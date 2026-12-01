import React from 'react';

// Компонент-функція: заголовок сторінки (ПІБ передається через props)
function Header(props) {
  return (
    <header>
      <h2>{props.name}</h2>
    </header>
  );
}

export default Header;
