import React from 'react';
import Header from './components/Header';
import Content from './components/Content';
import GoodsGallery from './components/GoodsGallery';
import { profile } from './data/profile';
import { goods } from './data/goods';

function App() {
  return (
    <div className="app">
      <Header name={profile.name} />
      <Content profile={profile} />
      <GoodsGallery goods={goods} />
    </div>
  );
}

export default App;
