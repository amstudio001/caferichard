import { ArrowDown, ArrowRight } from 'lucide-react';
import type { Category, Lang, Page, Translations } from '../types';
import './coffee.css';

const chapters = [
  {
    id: 'coffee',
    marker: '01',
    name: 'Coffee',
    note: 'Origins, roast, character.',
    image: '/brand/editorial/espresso-pour.jpg',
    tone: 'coffee',
  },
  {
    id: 'tea',
    marker: '02',
    name: 'Tea',
    note: 'Leaves, gardens, quiet rituals.',
    image: '/brand/editorial/tea-boxes.jpg',
    tone: 'tea',
  },
  {
    id: 'chocolate',
    marker: '03',
    name: 'Chocolate',
    note: 'A pause made richer.',
    image: '/brand/editorial/chocolate-selection.jpg',
    tone: 'chocolate',
  },
];

export default function CoffeePage({
  t,
  lang,
  clickTo,
  openCategory,
}: {
  t: Translations;
  lang: Lang;
  clickTo: (page: Page, label: string) => React.ReactNode;
  openCategory: (category: Category) => void;
}) {
  const words = lang === 'HY'
    ? { eyebrow: 'Cafés Richard · Հավաքածու', lede: 'Սուրճի, թեյի և շոկոլադի տեսականի', copy: 'Ծանոթացեք մեր սուրճի, թեյի և շոկոլադե ըմպելիքների տեսականուն։ Յուրաքանչյուր բաժակի համը ձևավորվում է բաղադրիչների ընտրության և պատրաստման եղանակի շնորհիվ։', explore: 'Բացահայտել հավաքածուն', notes: ['Ծագում, բովում, համ։', 'Թեյի տերևներն ու դրանց ծագումը։', 'Շոկոլադի հարուստ համը։'], signature: 'Cafés Richard-ի հեղինակային խառնուրդները', names: ['Սուրճ', 'Թեյ', 'Շոկոլադ'] }
    : lang === 'RU'
      ? { eyebrow: 'Cafés Richard · Коллекция', lede: 'Три мира. Искусство вкуса.', copy: 'Кофе, чай и шоколад приглашают замедлиться, исследовать и наслаждаться. Откройте для себя характер каждого напитка и мастерство его создания.', explore: 'Открыть коллекцию', notes: ['Происхождение, обжарка, характер.', 'Листья, сады, тихие ритуалы.', 'Пауза с насыщенным вкусом.'], signature: 'Фирменный стиль Cafés Richard', names: ['Кофе', 'Чай', 'Шоколад'] }
      : { eyebrow: 'Cafés Richard · The collection', lede: 'Three worlds. One art of taste.', copy: 'Coffee, tea and chocolate invite us to slow down, explore and savour. Discover the ingredients and gestures behind each cup.', explore: 'Explore the collection', notes: ['Origins, roast, character.', 'Leaves, gardens, quiet rituals.', 'A pause made richer.'], signature: 'The Cafés Richard signature', names: ['Coffee', 'Tea', 'Chocolate'] };
  const localizedChapters = chapters.map((chapter, index) => ({ ...chapter, name: words.names[index], note: words.notes[index] }));
  return (
    <main className="coffee-world">
      <section className="coffee-world-intro">
        <div className="coffee-world-image">
          <img src="/brand/editorial/coffee-cups.jpg" alt="" />
          <span className="coffee-world-stamp">Maison Richard · 1892</span>
        </div>
        <div className="coffee-world-heading">
          <p className="eyebrow">{words.eyebrow}</p>
          <h1>{t.catalogTitle}</h1>
          <p className="coffee-world-lede">{words.lede}</p>
          <p className="coffee-world-copy">{words.copy}</p>
          <a className="coffee-world-scroll" href="#coffee">
            <span>{words.explore}</span><ArrowDown aria-hidden="true" />
          </a>
        </div>
        <span className="coffee-world-side-note">French roasting house · Since 1892</span>
      </section>

      <section className="coffee-world-chapters" aria-label="The collection">
        {localizedChapters.map((chapter, index) => (
          <article className={`coffee-world-chapter is-${chapter.tone}`} id={chapter.id} key={chapter.id}>
            <img src={chapter.image} alt="" loading="lazy" />
            <div className="coffee-world-chapter-shade" />
            <div className="coffee-world-chapter-copy">
              <span className="coffee-world-marker">{chapter.marker} / Collection</span>
              <h2>{chapter.name}</h2>
              <p>{chapter.note}</p>
            </div>
            <button className="coffee-world-chapter-link" onClick={() => openCategory(index === 0 ? 'coffeeBeans' : index === 1 ? 'tea' : 'chocolate')} aria-label={`Discover ${chapter.name}`}>
              <ArrowRight aria-hidden="true" />
            </button>
          </article>
        ))}
      </section>

      <section className="coffee-world-signature" id="collection-note">
        <div className="coffee-world-signature-copy">
          <p className="eyebrow">{words.signature}</p>
          <h2>{t.signature}</h2>
          <p>{t.signatureText}</p>
          <div className="range-types"><span>{t.singleOrigin}</span><span>{t.specialty}</span></div>
          {clickTo('products', t.productsCta)}
        </div>
        <figure className="coffee-world-packshot">
          <img src="https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_PerleNoire_1kg_WhiteBG_Square.png?v=1756933537&width=900" alt="Cafés Richard Perle Noire coffee" loading="lazy" />
          <figcaption>Perle Noire · {t.signature}</figcaption>
        </figure>
      </section>
    </main>
  );
}
