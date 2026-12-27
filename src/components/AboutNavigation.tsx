import { ArrowRight } from 'lucide-react';
import { aboutLabels } from '../about-content';
import { editorialCopy } from '../editorial-copy';
import type { Lang, Page, Translations } from '../types';
import './about-navigation.css';

const coffeeAcademyUrl = 'https://www.cafesrichard.fr/lacademie-du-cafe';

export default function AboutNavigation({ lang, t, onNavigate, mobile = false }: {
  lang: Lang; t: Translations; onNavigate: (page: Page) => void; mobile?: boolean;
}) {
  const a = aboutLabels[lang];
  const groups: { title: string; links: [Page, string][] }[] = [
    { title: t.aboutUs, links: [['about', a.about], ['story', t.story], ['commitments', a.commitments]] },
    { title: t.menuRetail, links: [['retail', a.retail], ['coffee-academy', a['coffee-academy']]] },
    { title: t.menuWorld, links: [['international', a.international], ['armenia', editorialCopy[lang].communityLabel], ['partners', t.partners]] },
  ];

  if (mobile) {
    return (
      <div className="mobile-submenu-list">
        {groups.flatMap((group) => group.links).map(([page, title]) => (
          page === 'coffee-academy' ? (
            <a className="mobile-academy-link" key={page} href={coffeeAcademyUrl} target="_blank" rel="noreferrer">
              <span>{title}</span><ArrowRight aria-hidden="true" />
            </a>
          ) : (
            <button type="button" key={page} onClick={() => onNavigate(page)}>
              <span>{title}</span><ArrowRight aria-hidden="true" />
            </button>
          )
        ))}
      </div>
    );
  }

  return (
    <div className="about-mega-grid about-standard-menu">
      {groups.map((group) => (
        <section className="mega-menu-column" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([page, title]) => (
            page === 'coffee-academy' ? (
              <a className="mega-text-link" key={page} href={coffeeAcademyUrl} target="_blank" rel="noreferrer">{title}</a>
            ) : (
              <button className="mega-text-link" key={page} onClick={() => onNavigate(page)}>{title}</button>
            )
          ))}
        </section>
      ))}
    </div>
  );
}
