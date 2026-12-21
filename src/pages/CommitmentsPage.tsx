import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Lang } from '../types';
import './commitments.css';

const content = {
  EN: {
    label: 'Cafés Richard · Our commitments',
    title: 'A more responsible coffee',
    intro: 'Cafés Richard describes its approach through four commitments, from the sourcing of coffee to the service of the cup.',
    explore: 'Explore the commitments',
    pillarsTitle: 'Four pillars of the approach',
    pillars: [
      ['Responsible purchasing', 'Cafés Richard works towards responsible purchasing, particularly for green coffee, and seeks to make its range respond to sustainability challenges.'],
      ['Quality of products and service', 'The brand aims to maintain quality throughout the coffee journey and in customer service. Its Coffee Academy shares preparation and tasting know-how.'],
      ['People in the coffee community', 'Cafés Richard describes a commitment to respecting coffee producers and developing the skills and working life of its employees.'],
      ['Environmental footprint', 'The brand works to reduce the impact of its activities, including roasting, packaging and logistics, and to support practices that respect ecosystems.'],
    ],
    localTitle: 'For professionals in Armenia',
    localText: 'Contact us for advice on choosing coffee and solutions for your establishment.',
    contact: 'Contact us',
  },
  HY: {
    label: 'Cafés Richard · Մեր հանձնառությունները',
    title: 'Սուրճի հանդեպ պատասխանատու մոտեցում',
    intro: 'Cafés Richard-ը ներկայացնում է իր մոտեցումը չորս ուղղությամբ՝ սուրճի ձեռքբերումից մինչև բաժակի մատուցումը։',
    explore: 'Ծանոթանալ ուղղություններին',
    pillarsTitle: 'Մոտեցման չորս ուղղությունները',
    pillars: [
      ['Պատասխանատու գնումներ', 'Cafés Richard-ը ձգտում է պատասխանատու գնումների, հատկապես կանաչ սուրճի դեպքում, և փորձում է տեսականին համապատասխանեցնել կայունության մարտահրավերներին։'],
      ['Արտադրանքի և ծառայության որակ', 'Բրենդը ձգտում է ապահովել որակը սուրճի ճանապարհի բոլոր փուլերում և հաճախորդների սպասարկման ընթացքում։ Սուրճի ակադեմիան փոխանցում է պատրաստման և համտեսման գիտելիքներ։'],
      ['Մարդիկ և նրանց հմտությունները', 'Cafés Richard-ը կարևորում է սուրճ արտադրողների նկատմամբ հարգանքը, աշխատակիցների հմտությունների զարգացումը և աշխատանքային կյանքի որակը։'],
      ['Բնապահպանական ազդեցություն', 'Բրենդն աշխատում է նվազեցնել բովման, փաթեթավորման և լոգիստիկայի ազդեցությունը և աջակցել էկոհամակարգերի նկատմամբ հարգալից գործելակերպին։'],
    ],
    localTitle: 'Հայաստանի մասնագետների համար',
    localText: 'Կապվեք մեզ հետ՝ սուրճի և ձեր հաստատության համար լուծումների ընտրության խորհրդատվություն ստանալու համար։',
    contact: 'Կապ մեզ հետ',
  },
  RU: {
    label: 'Cafés Richard · Наши обязательства',
    title: 'Более ответственный кофе',
    intro: 'Cafés Richard описывает свой подход через четыре направления — от закупки кофе до его подачи в чашке.',
    explore: 'Изучить направления',
    pillarsTitle: 'Четыре направления подхода',
    pillars: [
      ['Ответственные закупки', 'Cafés Richard стремится к ответственным закупкам, особенно зелёного кофе, и учитывает задачи устойчивого развития при формировании ассортимента.'],
      ['Качество продукции и сервиса', 'Бренд стремится поддерживать качество на всех этапах пути кофе и в обслуживании клиентов. Академия кофе передаёт знания о приготовлении и дегустации.'],
      ['Люди кофейной отрасли', 'Cafés Richard подчёркивает уважение к производителям кофе и важность развития навыков сотрудников и качества их рабочей жизни.'],
      ['Экологический след', 'Бренд работает над снижением воздействия обжарки, упаковки и логистики и поддерживает практики, бережные к экосистемам.'],
    ],
    localTitle: 'Для профессионалов в Армении',
    localText: 'Свяжитесь с нами, чтобы получить консультацию по выбору кофе и решений для вашего заведения.',
    contact: 'Связаться с нами',
  },
};

const images = [
  '/brand/editorial/coffee-selection.jpg',
  '/brand/editorial/barista-pour.jpg',
  '/brand/editorial/espresso-pour.jpg',
];

export default function CommitmentsPage({ lang, onContact }: { lang: Lang; onContact: () => void }) {
  const t = content[lang];
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 0;
      for (let i = 0; i < t.pillars.length; i++) {
        const section = document.getElementById(`commitment-${i}`);
        if (section && section.getBoundingClientRect().top <= 160) current = i;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [t.pillars.length]);
  return (
    <div className="commitments-page">
      <div className="commitments-layout">
        <aside className="commitments-sidebar">
          <p className="commitments-kicker">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="commitments-intro">{t.intro}</p>
          <nav className="commitments-index" aria-label={t.pillarsTitle}>
            {t.pillars.map(([title], i) => (
              <a key={title} href={`#commitment-${i}`} aria-current={active === i ? 'location' : undefined}>
                {title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="commitments-chapters">
          {t.pillars.map(([title, description], i) => (
            <article className="commitments-article" id={`commitment-${i}`} key={title}>
              {images[i] && (
                <div className="commitments-article-image">
                  <img src={images[i]} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
                </div>
              )}
              <div className="commitments-article-copy">
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <section className="commitments-local">
        <div>
          <h2>{t.localTitle}</h2>
          <p>{t.localText}</p>
        </div>
        <button className="red-button" onClick={onContact}>{t.contact} <ArrowRight aria-hidden="true" /></button>
      </section>
    </div>
  );
}
