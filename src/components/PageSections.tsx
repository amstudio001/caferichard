import { ArrowRight, Coffee } from 'lucide-react';
import type { Category, Lang, Page, Translations } from '../types';
import { aboutLabels } from '../about-content';
import { editorialCopy } from '../editorial-copy';
import { contactDetails, hasContactEmail } from '../contact-details';
import { categoryKeys } from '../data';
import './PageSections.css';

export function PageHero({ title, image }: { title: string; image: string }) {
  return (
    <section className="page-banner">
      <img src={image} alt="" />
      <h1>{title}</h1>
    </section>
  );
}

export function BuyPanel({ t }: { t: Translations }) {
  return (
    <section className="buy-panel" id="retail">
      <Coffee className="buy-mug" aria-hidden="true" />
      <h2>{t.purchase}</h2>
      <div>
        <a href="/contact">
          {t.contact}
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}

export function SiteFooter({
  t,
  lang,
  go,
  businesses,
  openBusiness,
  onLanguageChange,
  onCategory,
}: {
  t: Translations;
  lang: Lang;
  go: (page: Page) => void;
  businesses: readonly string[];
  openBusiness: (business: string) => void;
  onLanguageChange: (lang: Lang) => void;
  onCategory: (key: Category | 'all') => void;
}) {
  const copy = editorialCopy[lang];
  const categoryLabels = t.categoryNames.split('|');
  const address = {
    EN: '13 Abovyan Street, Yerevan',
    HY: 'Աբովյան 13, Երևան',
    RU: 'ул. Абовяна, 13, Ереван',
  }[lang];
  const country = { EN: 'Armenia', HY: 'Հայաստան', RU: 'Армения' }[lang];
  const aboutLinks: Array<[string, Page]> = [
    [aboutLabels[lang].about, 'about'],
    [t.story, 'story'],
    [{ EN: 'In Armenia', HY: 'Հայաստանում', RU: 'В Армении' }[lang], 'armenia'],
    [aboutLabels[lang].commitments, 'commitments'],
    [aboutLabels[lang].international, 'international'],
    [aboutLabels[lang].retail, 'retail'],
    [aboutLabels[lang]['coffee-academy'], 'coffee-academy'],
  ];

  return (
    <footer className="editorial-footer">
      <div className="editorial-footer-inner">
        <div className="editorial-footer-brand-row">
          <button className="editorial-footer-brand" onClick={() => go('home')} aria-label={`Cafés Richard · ${copy.home}`}>
            <img src="/brand/logos/logo-footer.png" alt="Cafés Richard" />
          </button>
          <div className="editorial-footer-social">
            <a href={contactDetails.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={contactDetails.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4A23 23 0 0 0 15 1c-3.2 0-5 2-5 5.5V9H7v4h3v8z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="editorial-footer-map">
          <section>
            <h2>{t.forBusiness}</h2>
            {businesses.map((business) => (
              <button key={business} onClick={() => openBusiness(business)}>
                {t[business]}
              </button>
            ))}
          </section>
          <section>
            <h2>{t.ourProducts}</h2>
            {categoryKeys.map((key, i) => (
              <button key={key} onClick={() => onCategory(key)}>
                {categoryLabels[i]}
              </button>
            ))}
          </section>
          <section>
            <h2>{t.aboutUs}</h2>
            {aboutLinks.map(([label, page]) => (
              <button key={page} onClick={() => go(page)}>
                {label}
              </button>
            ))}
          </section>
          <section className="footer-local">
            <h2>{copy.location}</h2>
            <p>
              {address}
              <br />
              {country}
            </p>
            <a href={contactDetails.mapUrl} target="_blank" rel="noreferrer">
              {lang === 'HY' ? 'Բացել քարտեզը' : lang === 'RU' ? 'Открыть карту' : 'Open map'} ↗
            </a>
            <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
            {hasContactEmail && (
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            )}
            <button onClick={() => go('contact')}>{t.contact}</button>
            <div className="footer-region">
              <span>
                {copy.region} · {country}
              </span>
              <div className="footer-languages" role="group" aria-label={copy.language}>
                {(['HY', 'RU', 'EN'] as const).map((item) => (
                  <button
                    key={item}
                    aria-pressed={lang === item}
                    onClick={() => onLanguageChange(item)}
                  >
                    {item === 'HY' ? 'AM' : item}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
        <div className="editorial-footer-bottom">
          <span>© {new Date().getFullYear()} — CAFÉS RICHARD</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {t.backTop} ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
