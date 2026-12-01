import React from 'react';

// Компонент-функція: зображення. Ширина (px) передається через props
function Image(props) {
  return (
    <img
      src={props.src}
      alt={props.alt}
      style={{ width: props.width + 'px' }}
    />
  );
}

export default Image;
