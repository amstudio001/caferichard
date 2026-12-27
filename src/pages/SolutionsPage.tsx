import { ArrowRight } from 'lucide-react';
import { BuyPanel } from '../components/PageSections';
import { businessImages } from '../data';
import type { Translations } from '../types';
import './solutions.css';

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
        {businesses.map((key) => (
          <article className="solution-row" id={key} key={key}>
            <div className="solution-row-image">
              <img src={businessImages[key as keyof typeof businessImages]} alt="" loading="lazy" />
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
