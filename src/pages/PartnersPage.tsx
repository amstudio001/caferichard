import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { partnerGroups } from '../partners';
import type { Lang, Translations } from '../types';
import './partners.css';

const instagramUrl = 'https://www.instagram.com/cafes_richard_yerevan/';

export default function PartnersPage({ t, lang, onContact }: {
  t: Translations;
  lang: Lang;
  onContact: () => void;
}) {
  const eyebrow = {
    EN: 'A LOCAL NETWORK · ARMENIA',
    HY: 'ՏԵՂԱԿԱՆ ԳՈՐԾԸՆԿԵՐՆԵՐ · ՀԱՅԱՍՏԱՆ',
    RU: 'МЕСТНЫЕ ПАРТНЁРЫ · АРМЕНИЯ',
  }[lang];

  return (
    <div className="partners-page">
      <section className="partners-intro">
        <p className="partners-eyebrow">{eyebrow}</p>
        <h1>{t.partnersTitle}</h1>
        <p>{t.partnersIntro}</p>
      </section>
      <section className="partners-directory" aria-label={t.partners}>
        <div className="partners-directory-heading">
          <span>CAFÉS RICHARD · ARMENIA</span>
          <span>{lang === 'RU' ? 'ЕРЕВАН · АРМЕНИЯ' : lang === 'HY' ? 'ԵՐԵՎԱՆ · ՀԱՅԱՍՏԱՆ' : 'YEREVAN · ARMENIA'}</span>
        </div>
        {partnerGroups.map((group) => (
          <section className="partners-group" key={group.key}>
            <h2>{group.key === 'hospitality' ? t.partnerHospitality : t.partnerBusiness}</h2>
            <div className="partners-grid">
              {group.names.map((name) => (
                <article className="partner-name-card" key={name}>
                  <span aria-hidden="true" />
                  <h3>{name}</h3>
                </article>
              ))}
            </div>
          </section>
        ))}
        <a className="partners-instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
          {t.partnersInstagram}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </section>
      <section className="partners-contact">
        <div>
          <p className="partners-eyebrow">CAFÉS RICHARD · ARMENIA</p>
          <h2>{t.partnersContactTitle}</h2>
        </div>
        <div className="partners-contact-copy">
          <p>{t.partnersContactText}</p>
          <button type="button" onClick={onContact}>
            {t.partnersContact}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
