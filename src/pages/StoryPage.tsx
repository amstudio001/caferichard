import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { storyContent, storyYears } from '../story-content';
import type { Lang, Page, Translations } from '../types';
import './story.css';

export default function StoryPage({ t, lang, onNavigate }: { t: Translations; lang: Lang; onNavigate: (page: Page) => void }) {
  const copy = storyContent[lang];
  const [year, setYear] = useState(0);
  const sections = useRef<(HTMLElement | null)[]>([]);
  const rail = useRef<HTMLElement>(null);
  const yearLinks = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const threshold = Math.min(window.innerHeight * 0.35, 260);
      let current = 0;
      sections.current.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) current = index;
      });
      setYear(current);
      frame = 0;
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
  }, []);

  useEffect(() => {
    const list = rail.current;
    const link = yearLinks.current[year];
    if (!list || !link) return;
    const box = list.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (box.width > box.height) {
      if (item.left < box.left || item.right > box.right)
        list.scrollTo({ left: list.scrollLeft + item.left - box.left - 16, behavior: 'instant' });
    }
  }, [year]);

  return (
    <div className="story-page">
      <section className="story-heading">
        <p>{copy.label}</p>
        <h1>{t.story}</h1>
        <h2>{copy.heading}</h2>
        <p className="story-heading-intro">{copy.intro}</p>
      </section>
      <div className="story-layout" id="timeline">
        <nav className="story-rail" ref={rail} aria-label={copy.choose}>
          {storyYears.map((item, index) => (
            <a key={item} href={`#story-${item}`}
              ref={(node) => { yearLinks.current[index] = node; }}
              aria-current={year === index ? 'location' : undefined}>
              {item}
            </a>
          ))}
        </nav>
        <div className="story-entries">
          <h2 className="story-timeline-title">{copy.history}</h2>
          {storyYears.map((item, index) => (
            <article className="story-entry" id={`story-${item}`} key={item}
              ref={(node) => { sections.current[index] = node; }}>
              <div className="story-entry-image">
                <img src={`/brand/history/${item}.jpg`} alt="" loading={index ? 'lazy' : 'eager'} decoding="async" />
              </div>
              <div className="story-entry-copy">
                <span className="story-entry-year">{item}</span>
                <h3>{copy.milestones[index][0]}</h3>
                <p>{copy.milestones[index][1]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <section className="story-local">
        <div>
          <h2>{copy.armenia}</h2>
          <p>{copy.armeniaText}</p>
          <button className="story-local-link" onClick={() => onNavigate('armenia')}>
            {{ EN: 'Discover Cafés Richard in Armenia', HY: 'Բացահայտել Cafés Richard-ը Հայաստանում', RU: 'О Cafés Richard в Армении' }[lang]} <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
