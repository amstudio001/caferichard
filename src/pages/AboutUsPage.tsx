import { ArrowRight, ChevronRight } from 'lucide-react';
import { editorialCopy } from '../editorial-copy';
import { aboutPageCopy } from '../about-page-copy';
import { contactDetails } from '../contact-details';
import type { Lang, Page } from '../types';
import './about-us.css';

export default function AboutUsPage({ lang, onNavigate, onCareer }: {
  lang: Lang;
  onNavigate: (page: Page) => void;
  onCareer: () => void;
}) {
  const t = aboutPageCopy[lang];
  const labels = editorialCopy[lang];
  const destinations: Page[] = ['products', 'solutions', 'coffee-academy'];
  return (
    <div className="about-editorial">
      <section className="about-hero">
        <div className="about-hero-copy">
          <nav className="about-breadcrumb" aria-label={labels.breadcrumb}>
            <button onClick={() => onNavigate('home')}>{labels.home}</button>
            <ChevronRight aria-hidden="true" />
            <span aria-current="page">{labels.breadcrumb}</span>
          </nav>
          <p className="about-kicker">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="about-intro">{labels.intro}</p>
        </div>
        <div className="about-hero-image">
          <img src="/brand/yerevan-posts/extereir.jpg" alt="Cafés Richard café exterior" fetchPriority="high" />
        </div>
      </section>
      <section className="about-approach">
        <p className="about-kicker">Cafés Richard</p>
        <div>
          <h2>{t.approachTitle}</h2>
          <p>{t.approachText}</p>
          <p>{t.approachLocal}</p>
        </div>
      </section>
      <section className="about-history-feature">
        <div className="about-history-image">
          <img src="/brand/history/1892.jpg" alt="" loading="lazy" />
          <span>1892</span>
        </div>
        <div className="about-history-copy">
          <p className="about-kicker">Maison Richard</p>
          <h2>{t.storyTitle}</h2>
          <p>{t.storyText}</p>
          <button className="about-link" onClick={() => onNavigate('story')}>{t.storyLink} <ArrowRight aria-hidden="true" /></button>
        </div>
      </section>
      <section className="about-expertise">
        <h2>{t.expertiseTitle}</h2>
        <div className="about-expertise-grid">
          {t.expertise.map((item, index) => (
            <article key={destinations[index]}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <button className="about-link" onClick={() => onNavigate(destinations[index])}>{item.link} <ArrowRight aria-hidden="true" /></button>
            </article>
          ))}
        </div>
      </section>
      <section className="about-local">
        <div>
          <p className="about-kicker">{t.label}</p>
          <h2>{t.localTitle}</h2>
          <p>{t.localText}</p>
        </div>
        <div className="about-local-actions">
          <button className="about-link" onClick={() => onNavigate('armenia')}>{t.localTitle} <ArrowRight aria-hidden="true" /></button>
          <button className="about-link" onClick={() => onNavigate('contact')}>{t.contact} <ArrowRight aria-hidden="true" /></button>
          <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
          <button className="about-link" onClick={onCareer}>{labels.career} <ArrowRight aria-hidden="true" /></button>
        </div>
      </section>
    </div>
  );
}
