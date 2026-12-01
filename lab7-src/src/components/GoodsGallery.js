import React from 'react';
import GoodsCard from './GoodsCard';

// Галерея товарів: для кожного елемента масиву створюється GoodsCard
function GoodsGallery(props) {
  return (
    <section>
      <h3>Галерея товарів</h3>
      <div className="goods-gallery">
        {props.goods.map((item) => (
          <GoodsCard key={item.id} image={item.image} name={item.name} price={item.price} />
        ))}
      </div>
    </section>
  );
}

export default GoodsGallery;
