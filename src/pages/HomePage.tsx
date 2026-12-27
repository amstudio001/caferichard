import { ArrowRight, ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { BuyPanel } from '../components/PageSections';
import type { Lang, Page, Translations } from '../types';
import { contactDetails } from '../contact-details';
import { businessImages } from '../data';
import './home.css';

type Props = {
  t: Translations;
  lang: Lang;
  businesses: readonly string[];
  openBusiness: (business: string) => void;
  clickTo: (page: Page, label: string) => ReactNode;
  openCommitments: () => void;
};

const armeniaFeature = {
  EN: {
    label: 'Cafés Richard · Yerevan',
    title: 'Cafés Richard Armenia',
    text: 'Discover our café on Abovyan Street, where French coffee culture meets the rhythm of Yerevan.',
    action: 'Discover Cafés Richard Armenia',
    address: '13 Abovyan Street, Yerevan',
    map: 'Google Maps',
    photo: 'Cafés Richard café entrance in Yerevan',
  },
  HY: {
    label: 'Cafés Richard · Երևան',
    title: 'Cafés Richard-ը Հայաստանում',
    text: 'Բացահայտեք Աբովյան փողոցի մեր սրճարանը, որտեղ ֆրանսիական սուրճի մշակույթը հանդիպում է Երևանի առօրյային։',
    action: 'Բացահայտել Cafés Richard-ը Հայաստանում',
    address: 'Աբովյան 13, Երևան',
    map: 'Google Maps',
    photo: 'Cafés Richard սրճարանի մուտքը Երևանում',
  },
  RU: {
    label: 'Cafés Richard · Ереван',
    title: 'Cafés Richard в Армении',
    text: 'Откройте для себя наше кафе на улице Абовяна, где французская кофейная культура встречается с ритмом Еревана.',
    action: 'О Cafés Richard в Армении',
    address: 'ул. Абовяна, 13, Ереван',
    map: 'Google Maps',
    photo: 'Вход в Cafés Richard в Ереване',
  },
};

export default function HomePage({
  t,
  lang,
  businesses,
  openBusiness,
  clickTo,
  openCommitments,
}: Props) {
  const local = armeniaFeature[lang];

  return (
    <>
      <div className="home-intro-stage">
        <section
          className="home-hero home-hero-local"
          aria-label="Let’s cultivate the art of French coffee"
        >
          <img
            className="hero-media"
            src="/brand/yerevan-posts/extereir2.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-panel" aria-hidden="true" />
          <div className="hero-copy">
            <p className="hero-kicker">{t.heroLabel}</p>
            <h1>
              <strong>{t.heroA}</strong>
              <span>{t.heroB}</span>
              <span>{t.heroC}</span>
            </h1>
            {clickTo('about', t.learnAbout)}
          </div>
          <div className="hero-signature" aria-label="Maison Richard, established in 1892">
            <span>MAISON RICHARD</span>
            <strong>1892</strong>
          </div>
          <button
            className="hero-discover"
            onClick={() =>
              document.getElementById('pro-solutions')?.scrollIntoView({ behavior: 'smooth' })
            }
            aria-label={t.discover}
          >
            <ChevronDown />
          </button>
        </section>
        <section className="pro-section" id="pro-solutions">
          <div className="pro-intro">
            <p className="eyebrow">{t.ourPro}</p>
            <h2>{t.tailored}</h2>
            <p>{t.proText}</p>
          </div>
          <div className="solution-cards" aria-label={t.ourPro}>
            {businesses.map((key) => (
              <article className="solution-card" key={key}>
                <button
                  className="solution-card-trigger"
                  type="button"
                  onClick={() => openBusiness(key)}
                >
                  <span className="solution-card-image">
                    <img src={businessImages[key as keyof typeof businessImages]} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="solution-card-title">
                    <strong>{t[key]}</strong>
                    <span className="solution-card-plus" aria-hidden="true">
                      <ArrowRight />
                    </span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="home-armenia">
        <div className="home-armenia-copy">
          <p className="home-armenia-label">{local.label}</p>
          <h2>{local.title}</h2>
          <p className="home-armenia-text">{local.text}</p>
          <div className="home-armenia-action">{clickTo('armenia', local.action)}</div>
          <div className="home-armenia-address">
            <span>{local.address}</span>
            <a href={contactDetails.mapUrl} target="_blank" rel="noreferrer">
              {local.map} ↗
            </a>
          </div>
        </div>
        <div className="home-armenia-photo">
          <img src="/brand/yerevan/outside.jpg" alt={local.photo} loading="lazy" />
        </div>
      </section>
      <section className="home-partners" aria-labelledby="home-partners-title">
        <div className="home-partners-heading">
          <p className="eyebrow">CAFÉS RICHARD · ARMENIA</p>
          <h2 id="home-partners-title">{t.partnersTitle}</h2>
        </div>
        <div className="home-partners-summary">
          <p>{t.partnersHomeIntro}</p>
          <div>{clickTo('partners', t.partnersViewAll)}</div>
        </div>
      </section>
      <section className="coffee-section">
        <div className="coffee-photo">
          <img
            src="/brand/yerevan-posts/coffee.jpg"
            alt="Cafés Richard coffee served in colourful cups"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="coffee-copy">
          <p className="eyebrow">CAFÉS RICHARD</p>
          <h2>{t.coffeeTitle}</h2>
          <p>{t.coffeeText}</p>
          <div className="coffee-copy-action">{clickTo('products', t.productsCta)}</div>
        </div>
      </section>
      <section className="equipment-section">
        <div className="equipment-copy">
          <p className="eyebrow">CAFÉS RICHARD</p>
          <h2>{t.equipment}</h2>
          <p>{t.equipmentText}</p>
        </div>
        <div className="equipment-photo">
          <img src="/brand/yerevan-posts/details.jpg" alt="Cafés Richard espresso equipment" loading="lazy" />
        </div>
      </section>
      <section className="commit-section" id="commitments">
        <img src="/brand/collection/coffee-2.webp" alt="Coffee sourcing and roasting" loading="lazy" />
        <div className="commit-copy">
          <p className="eyebrow">CAFÉS RICHARD</p>
          <h2>
            {t.commitments}
            <br />
            <span>{t.sustainable}</span>
            <br />
            {t.growth}
          </h2>
          <button className="red-button" onClick={openCommitments}>
            {t.learnMore}
            <ArrowRight />
          </button>
        </div>
      </section>
      <BuyPanel t={t} />
    </>
  );
}
