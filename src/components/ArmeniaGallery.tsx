import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Lang } from '../types';

const photos = [
  '/brand/yerevan/outside.jpg',
  '/brand/editorial/cafe-street.jpg',
  '/brand/editorial/cafe-breakfast-table.jpg',
  '/brand/editorial/cafe-terrace-table.jpg',
  '/brand/editorial/coffee-cups.jpg',
  '/brand/editorial/espresso-pour.jpg',
  '/brand/yerevan-posts/interior2.jpg',
  '/brand/yerevan-posts/extereir2.jpg',
  '/brand/yerevan-posts/coffee.jpg',
];
const labels = {
  EN: { title: 'Café gallery', close: 'Close gallery', previous: 'Previous photo', next: 'Next photo', open: 'View photo', captions: ['The café entrance', 'A café visit', 'Coffee and breakfast', 'At the café terrace', 'Coffee cups', 'Latte preparation', 'Inside the café', 'The café exterior', 'Coffee at Cafés Richard'] },
  HY: { title: 'Սրճարանի պատկերասրահ', close: 'Փակել պատկերասրահը', previous: 'Նախորդ լուսանկարը', next: 'Հաջորդ լուսանկարը', open: 'Դիտել լուսանկարը', captions: ['Սրճարանի մուտքը', 'Այց սրճարան', 'Սուրճ և նախաճաշ', 'Սրճարանի բացօթյա հատվածում', 'Սուրճի բաժակներ', 'Լատտեի պատրաստում', 'Սրճարանի ներսում', 'Սրճարանի արտաքին տեսքը', 'Սուրճ Cafés Richard-ում'] },
  RU: { title: 'Галерея кафе', close: 'Закрыть галерею', previous: 'Предыдущее фото', next: 'Следующее фото', open: 'Посмотреть фото', captions: ['Вход в кафе', 'В кафе', 'Кофе и завтрак', 'Летняя терраса', 'Чашки кофе', 'Приготовление латте', 'Внутри кафе', 'Внешний вид кафе', 'Кофе в Cafés Richard'] },
};

export default function ArmeniaGallery({ lang }: { lang: Lang }) {
  const t = labels[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <section className="armenia-gallery" aria-labelledby="armenia-gallery-title">
      <h2 id="armenia-gallery-title">{t.title}</h2>
      <div className="armenia-gallery-grid">
        {photos.map((src, i) => (
          <figure key={src}>
            <button type="button" className="armenia-gallery-thumb" aria-label={`${t.open}: ${t.captions[i]}`}
              onClick={(event) => {
                opener.current = event.currentTarget;
                setIndex(i);
                dialog.current?.showModal();
              }}>
              <img src={src} alt="" loading="lazy" />
            </button>
          </figure>
        ))}
      </div>
      <a className="armenia-credit" href="https://www.instagram.com/cafes_richard_yerevan/" target="_blank" rel="noreferrer">Instagram ↗</a>
      <dialog ref={dialog} className="armenia-lightbox" aria-label={t.title}
        onClose={() => opener.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className="armenia-lightbox-content">
          <button className="armenia-lightbox-close" type="button" aria-label={t.close} onClick={() => dialog.current?.close()} autoFocus><X /></button>
          <button className="armenia-lightbox-prev" type="button" aria-label={t.previous} onClick={() => move(-1)}><ChevronLeft /></button>
          <img src={photos[index]} alt={t.captions[index]} />
          <button className="armenia-lightbox-next" type="button" aria-label={t.next} onClick={() => move(1)}><ChevronRight /></button>
          <span className="armenia-gallery-sr" aria-live="polite">{t.captions[index]} · {index + 1} / {photos.length}</span>
        </div>
      </dialog>
    </section>
  );
}
