import { ArrowLeft, ArrowRight } from 'lucide-react';
import { businessImages } from '../data';
import type { Lang, Translations } from '../types';
import { solutionChapters, solutionChapterTitles, solutionRange } from '../solution-copy';
import './solution-detail.css';

const imageFor: Record<string, string> = {
  cafeRestaurant: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-11/chr_banner.jpg.webp?h=294cf6b4&itok=914_6h9k',
  hotel: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-08/H%C3%B4tel_0.png.webp?h=9e69a031&itok=Ahtm69rx',
  bakery: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-11/boulangerie_banner.jpg.webp?h=0b5fc4ea&itok=o1kXBvOh',
  coffeeShop: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-11/coffee_shop_banner.jpg.webp?h=8ebaa08c&itok=34KM-Uq4',
  workplace: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-12/pause_cafe_bureau.jpg.webp?h=1f0bc3a8&itok=folmb821',
  healthcare: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-10/Sante.jpg.webp?h=4a7d1ed4&itok=eHQtac2K',
  tailorMade: 'https://www.cafesrichard.fr/sites/default/files/styles/1440x600/public/2025-06/73ff0d0746a81735a6e64309a2b77d42adeb90ef.png.webp?h=52b14946&itok=l5r9D8gT',
};

const sectionImages: Record<string, [string, string, string]> = {
  cafeRestaurant: ['/brand/editorial/cafe-breakfast.jpg', '/brand/yerevan-posts/details.jpg', '/brand/yerevan-posts/espresso.jpg'],
  hotel: ['/brand/yerevan-posts/journey.jpg', '/brand/yerevan-posts/hotel-equipment.jpg', '/brand/yerevan-posts/hotel-lobby.jpg'],
  bakery: ['https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-09/cafe_boulangerie.jpg.webp?h=a5696314&itok=CqUdfN8B', 'https://www.cafesrichard.fr/sites/default/files/styles/528x704/public/2025-08/Ambiance%20avec%20Gobelet%20en%20carton.jpg.webp?h=fc0531fb&itok=jWytGfFe', 'https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-10/Formations_SCA_Barista_Paris.PNG.webp?h=131b3b72&itok=8mVlCqVA'],
  coffeeShop: ['/brand/yerevan-posts/specialty-coffee.jpg', '/brand/yerevan-posts/Extraction.jpg', '/brand/yerevan-posts/process.jpg'],
  workplace: [
    'https://cdn.uc.assets.prezly.com/112a6751-7ab2-4492-a19d-5c0b7d6831fd/-/format/auto/Nescafe%CC%81%20Corner%20%281%29.jpg',
    'https://zoomzen-affiliation-media.s3.eu-west-3.amazonaws.com/cafe/guide-machine-cafe-bureau.webp',
    'https://www.pfeiffer-innenausbau.de/files/theme/img/leistungen/servicestationen/Servicestationen-Kaffeebars_6.jpg'
  ],
  healthcare: ['https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-12/distribution-cafe-hopital.jpg.webp?h=9d96f97f&itok=NNETGJXE', 'https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-12/cafe-filtre-collectivite.jpg.webp?h=9d96f97f&itok=Az2o_Ed7', 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-12/cafeteria-cafe-ecole.jpg.webp?h=9d96f97f&itok=ldFS9yTC'],
  tailorMade: ['https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-12/2025_tricycle_cr_face_085-c-nurra_bd.jpg.webp?h=2992ba0a&itok=ZFo2U5rQ', 'https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-11/2025_piaggio_cr_geste1_25-c-nurra_bd.jpg.webp?h=04308ebd&itok=OoVnMRY9', 'https://www.cafesrichard.fr/sites/default/files/styles/528x704/public/2025-12/2025_nano_cr_biais-228-c-nurra_bd-1_1.jpg.webp?h=062b1aad&itok=JaSyINww'],
};

const rangeImageFor: Record<string, string> = {
  cafeRestaurant: '/brand/yerevan-posts/range.jpg',
  hotel: '/brand/yerevan-posts/range-hotel.jpg',
  bakery: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-09/cafe_boulangerie_vae.jpg.webp?h=57024e64&itok=TXq2P6Ss',
  coffeeShop: '/brand/catalog/dk.jpg',
  workplace: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-08/Massaya.png.webp?h=c35ab9d9&itok=5KoOzpN9',
  healthcare: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-12/cafeteria-cafe-ecole.jpg.webp?h=9d96f97f&itok=ldFS9yTC',
  tailorMade: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-09/Perle_noir_solutions.png.webp?h=c35ab9d9&itok=MHkg12xV',
};

const serviceImageFor: Record<string, string> = {
  cafeRestaurant: '/brand/yerevan-posts/dedicated.jpg',
  hotel: '/brand/yerevan-posts/from-breakfast.jpg',
  bakery: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-09/machine-professionnelle_boulangerie_cafe.jpg.webp?h=fbedadb7&itok=1SENpuaw',
  coffeeShop: '/brand/editorial/coffee-latte.jpg',
  workplace: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-12/ambiance-tasse.jpg.webp?h=a93adadc&itok=6mCTJFwR',
  healthcare: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-12/the-etablissement-sante.jpg.webp?h=740180e0&itok=IuTWXkGH',
  tailorMade: 'https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-12/2025_nano_cr_biais-228-c-nurra_bd-1_1.jpg.webp?h=062b1aad&itok=JaSyINww',
};

type Props = {
  t: Translations;
  lang: Lang;
  businesses: readonly string[];
  business: string;
  openBusiness: (business: string) => void;
  onContact: (activity: string) => void;
};

export default function SolutionDetailPage({ t, lang, businesses, business, openBusiness, onContact }: Props) {
  const locale = lang === 'HY' ? 'hy-AM' : lang === 'RU' ? 'ru-RU' : 'en-US';
  const sentenceCase = (value: string) =>
    value.charAt(0).toLocaleUpperCase(locale) + value.slice(1).toLocaleLowerCase(locale);
  const title = sentenceCase(t[business] || t.solutions);
  const textBySection = solutionChapters[lang][business];
  const titlesBySection = solutionChapterTitles[lang][business];
  const range = solutionRange[lang][business];
  return (
    <div className={`solution-detail-page solution-detail-${business}`}>
      <section className="solution-detail-hero">
        <img
          src={businessImages[business as keyof typeof businessImages] || imageFor[business] || imageFor.cafeRestaurant}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="solution-detail-hero-copy">
          <h1>{title}</h1>
          <p>{t[`businessDetail_${business}`]}</p>
          <button className="solution-detail-contact" onClick={() => onContact(business)}>
            {sentenceCase(t.contact)}<ArrowRight aria-hidden="true" />
          </button>
        </div>
        <button className="solution-detail-back" onClick={() => openBusiness('')}>
          <ArrowLeft aria-hidden="true" />{sentenceCase(t.backSolutions)}
        </button>
      </section>

      <section className="solution-detail-chapters" aria-label={title}>
        {titlesBySection.map((rawHeading, i) => {
          const heading = sentenceCase(rawHeading);
          return (
          <article id={`solution-story-${i}`} className={`solution-chapter${i % 2 ? ' is-reversed' : ''}`} key={heading}>
            <div className="solution-chapter-image">
              <img src={sectionImages[business][i]} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="solution-chapter-copy">
              <h2>{heading}</h2>
              <p>{textBySection[i]}</p>
              {i === 2 && (
                <button className="solution-detail-contact" onClick={() => onContact(business)}>
                  {sentenceCase(t.contact)}<ArrowRight aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
          );
        })}
      </section>

      <section id="solution-range" className="solution-range">
        <div className="solution-range-heading">
          <h2>{range.title}</h2>
          <p>{range.intro}</p>
        </div>
        <div className="solution-range-layout">
          <figure className="solution-range-image">
            <img src={rangeImageFor[business] || sectionImages[business][0]} alt="" loading="lazy" decoding="async" />
          </figure>
          <div className="solution-range-items">
            {range.entries.map((entry) => (
              <article key={entry.name}>
                <h3>{entry.name}</h3>
                <p>{entry.detail}</p>
              </article>
            ))}
          </div>
        </div>
        {range.note && <p className="solution-range-note">{range.note}</p>}
      </section>

      <section id="solution-services" className="solution-services">
        <div className="solution-services-layout">
          <div className="solution-services-aside">
            <img src={serviceImageFor[business] || sectionImages[business][2]} alt="" loading="lazy" decoding="async" />
            <div className="solution-services-heading">
              <h2>{range.servicesTitle}</h2>
              <p>{range.servicesIntro}</p>
            </div>
          </div>
          <div className="solution-services-content">
            <div className="solution-services-list">
              {range.services.map((service) => (
                <article key={service.name}>
                  <h3>{service.name}</h3>
                  <p>{service.detail}</p>
                </article>
              ))}
            </div>
            <button className="solution-detail-contact" onClick={() => onContact(business)}>
              {sentenceCase(t.contact)}<ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="solution-related">
        <p className="eyebrow">{sentenceCase(t.ourPro)}</p>
        <h2>{sentenceCase(t.otherSolutions)}</h2>
        <div className="solution-related-list">
          {businesses.filter((key) => key !== business).map((key) => (
            <button key={key} onClick={() => openBusiness(key)}>
              {sentenceCase(t[key])}<ArrowRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
