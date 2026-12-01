import React from 'react';
import Image from './Image';

// Пари «колір фону / колір тексту» (як у лаб. №4): схеми змінюються по черзі
const SCHEMES_ITEM_2 = [
  { backgroundColor: '#ffd166', color: '#1b263b' },
  { backgroundColor: '#1b263b', color: '#ffd166' }
];
const SCHEMES_ITEM_3 = [
  { backgroundColor: '#06d6a0', color: '#073b4c' },
  { backgroundColor: '#073b4c', color: '#06d6a0' }
];

const SCALE_STEP = 1.2;
const MIN_WIDTH = 50;
const MAX_WIDTH = 2000;

// Колір після n кліків: до першого кліку стилю немає
function schemeFor(clicks, schemes) {
  return clicks === 0 ? {} : schemes[(clicks - 1) % schemes.length];
}

function clamp(width) {
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(width)));
}

// Компонент-клас: основний вміст сторінки зі станом (this.state)
class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      clicks2: 0, // кількість кліків на елементі №2
      clicks3: 0, // кількість кліків на елементі №3
      images: [{ id: 1, width: props.profile.photo.width }],
      nextId: 2
    };
    this.handleClick2 = this.handleClick2.bind(this);
    this.handleClick3 = this.handleClick3.bind(this);
    this.addImage = this.addImage.bind(this);
    this.resizeLast = this.resizeLast.bind(this);
    this.removeLast = this.removeLast.bind(this);
  }

  handleClick2() {
    this.setState((state) => ({ clicks2: state.clicks2 + 1 }));
  }

  handleClick3() {
    this.setState((state) => ({ clicks3: state.clicks3 + 1 }));
  }

  addImage() {
    this.setState((state) => ({
      images: [...state.images, { id: state.nextId, width: this.props.profile.photo.width }],
      nextId: state.nextId + 1
    }));
  }

  resizeLast(factor) {
    this.setState((state) => {
      if (state.images.length === 0) {
        return null;
      }
      const images = state.images.slice();
      const last = images.length - 1;
      images[last] = { ...images[last], width: clamp(images[last].width * factor) };
      return { images };
    });
  }

  removeLast() {
    this.setState((state) => ({ images: state.images.slice(0, -1) }));
  }

  render() {
    const { profile } = this.props;
    const { clicks2, clicks3, images } = this.state;
    const noImages = images.length === 0;

    return (
      <main>
        {/* Елемент №2: (131 mod 10) + 1 = 2 */}
        <p
          className="clickable"
          style={schemeFor(clicks2, SCHEMES_ITEM_2)}
          onClick={this.handleClick2}
        >
          {profile.birth}
        </p>

        {/* Наступний елемент №3 */}
        <p
          className="clickable"
          style={schemeFor(clicks3, SCHEMES_ITEM_3)}
          onClick={this.handleClick3}
        >
          {profile.education}
        </p>

        <h3>Хобі</h3>
        <ul>
          {profile.hobbies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>Улюблені книги та фільми</h3>
        <ol>
          {profile.favorites.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>

        <h3>{profile.cityTitle}</h3>
        <p>{profile.cityText}</p>

        <div className="gallery">
          {images.map((image) => (
            <a key={image.id} href={profile.photo.link} target="_blank" rel="noopener noreferrer">
              <Image src={profile.photo.src} alt={profile.photo.alt} width={image.width} />
            </a>
          ))}
        </div>

        <div className="buttons">
          <button type="button" onClick={this.addImage}>Додати</button>
          <button type="button" disabled={noImages} onClick={() => this.resizeLast(SCALE_STEP)}>
            Збільшити
          </button>
          <button type="button" disabled={noImages} onClick={() => this.resizeLast(1 / SCALE_STEP)}>
            Зменшити
          </button>
          <button type="button" disabled={noImages} onClick={this.removeLast}>Видалити</button>
        </div>
      </main>
    );
  }
}

export default Content;
