import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Lang } from '../types';

const photos = [
  '/brand/yerevan/outside.jpg',
  '/brand/yerevan-posts/window.jpg',
  '/brand/yerevan-posts/cafe.jpg',
  '/brand/yerevan-posts/barista.jpg',
  '/brand/yerevan-posts/details.jpg',
  '/brand/yerevan-posts/espresso.jpg',
];
const labels = {
  EN: { title: 'Café gallery', close: 'Close gallery', previous: 'Previous photo', next: 'Next photo', open: 'View photo', captions: ['The café entrance', 'The café window', 'Inside the café', 'The barista', 'Café details', 'Preparing espresso'] },
  HY: { title: 'Սրճարանի պատկերասրահ', close: 'Փակել պատկերասրահը', previous: 'Նախորդ լուսանկարը', next: 'Հաջորդ լուսանկարը', open: 'Դիտել լուսանկարը', captions: ['Սրճարանի մուտքը', 'Սրճարանի ցուցափեղկը', 'Սրճարանի ներսում', 'Բարիստան', 'Սրճարանի մանրամասները', 'Էսպրեսոյի պատրաստում'] },
  RU: { title: 'Галерея кафе', close: 'Закрыть галерею', previous: 'Предыдущее фото', next: 'Следующее фото', open: 'Посмотреть фото', captions: ['Вход в кафе', 'Витрина кафе', 'Внутри кафе', 'Бариста', 'Детали кафе', 'Приготовление эспрессо'] },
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
