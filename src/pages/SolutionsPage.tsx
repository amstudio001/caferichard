import { ArrowRight } from 'lucide-react';
import { BuyPanel } from '../components/PageSections';
import type { Translations } from '../types';
import './solutions.css';

const businessImages = [
  '/brand/pro-cafe.webp',
  '/brand/hotel.webp',
  '/brand/bakery.webp',
  '/brand/equipment.webp',
  '/brand/service.webp',
  '/brand/hero-poster.webp',
  '/brand/coffee-1.webp',
];

type Props = {
  t: Translations;
  businesses: readonly string[];
  onOpenBusiness: (business: string) => void;
};

export default function SolutionsPage({ t, businesses, onOpenBusiness }: Props) {
  return (
    <>
      <section className="solutions-intro" id="equipment-services">
        <div>
          <p className="eyebrow">{t.ourPro}</p>
          <h2>{t.tailored}</h2>
        </div>
        <p className="solutions-intro-copy">{t.solutionsIntro}</p>
      </section>
      <section className="solutions-list" aria-label={t.forBusiness}>
        {businesses.map((key, index) => (
          <article className="solution-row" id={key} key={key}>
            <div className="solution-row-image">
              <img src={businessImages[index]} alt="" loading="lazy" />
            </div>
            <div className="solution-row-copy">
              <h2>{t[key]}</h2>
              <button onClick={() => onOpenBusiness(key)}>
                {t.learnMore}
                <ArrowRight />
              </button>
            </div>
          </article>
        ))}
      </section>
      <BuyPanel t={t} />
    </>
  );
}
