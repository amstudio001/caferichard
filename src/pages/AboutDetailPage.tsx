import { ArrowRight } from 'lucide-react';
import { aboutContent, type AboutKind } from '../about-content';
import type { Lang, Page } from '../types';
import './about-detail.css';

const images: Record<AboutKind, string> = {
  about: '/brand/yerevan-posts/interior2.jpg',
  international: '/brand/editorial/coffee-table.jpg',
  retail: '/brand/editorial/cafe-breakfast.jpg',
  'coffee-academy': '/brand/editorial/barista-pour.jpg',
};

export default function AboutDetailPage({
  kind,
  lang,
  onNavigate,
  actionLabel,
}: {
  kind: AboutKind;
  lang: Lang;
  onNavigate: (page: Page) => void;
  actionLabel: string;
}) {
  const copy = aboutContent[lang][kind];
  const destination: Page =
    kind === 'international' || kind === 'coffee-academy'
      ? 'contact'
      : kind === 'retail'
        ? 'products'
        : 'story';
  return (
    <div className="about-detail">
      <section className="about-detail-hero">
        <div>
          <p className="eyebrow">Cafés Richard · Maison Richard</p>
          <h1>{copy.title}</h1>
          <p className="about-detail-intro">{copy.intro}</p>
        </div>
        <img src={images[kind]} alt="" fetchPriority="high" />
      </section>
      <section className="about-detail-sections">
        {copy.sections.map(([title, text]) => (
          <article key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
        <button className="red-button" onClick={() => onNavigate(destination)}>
          {actionLabel} <ArrowRight aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
