import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Category, Lang, Translations } from '../types';
import { catalogProducts } from '../catalog-products';
import './catalog.css';

type Props = {
  t: Translations;
  lang: Lang;
  category: Category | 'all';
  setCategory: (category: Category | 'all') => void;
  categoryKeys: readonly Category[];
  categoryLabel: (category: Category) => string;
};

const emptyCopy = {
  EN: {
    title: 'No verified products in this collection yet',
    note: 'We only show products with confirmed catalogue information.',
    reset: 'View coffee collection',
  },
  HY: {
    title: 'Այս բաժնում դեռ չկան հաստատված տվյալներով ապրանքներ',
    note: 'Ցուցադրվում են միայն այն ապրանքները, որոնց տվյալները հաստատված են կատալոգում։',
    reset: 'Դիտել սուրճի հավաքածուն',
  },
  RU: {
    title: 'В этой коллекции пока нет подтверждённых товаров',
    note: 'Мы показываем только позиции с подтверждёнными данными каталога.',
    reset: 'Смотреть коллекцию кофе',
  },
} as const;
const headingCopy = {
  EN: {
    eyebrow: [
      'The Cafés Richard collection',
      'Signature blends',
      'Coffee selection',
      'Filter collection',
      'Coffee pods',
      'Coffee capsules',
      'Tea & herbal infusions',
      'Chocolate & gourmet drinks',
      'Sweet treats',
      'Tableware & accessories',
    ],
    title: [
      'Coffee, tea & more',
      'Specialty coffees',
      'Ground coffee',
      'Filter coffee',
      'Espresso pods',
      'Premium capsules',
      'Tea for every moment',
      'A chocolate pause',
      'Little indulgences',
      'The art of serving',
    ],
    note: 'Product references from Cafés Richard catalogues. Availability in Armenia should be confirmed locally.',
  },
  HY: {
    eyebrow: [
      'Cafés Richard-ի հավաքածու',
      'Ֆիրմային խառնուրդներ',
      'Սուրճի ընտրանի',
      'Ֆիլտրով սուրճ',
      'Սուրճի պոդեր',
      'Սուրճի պարկուճներ',
      'Թեյ և բուսական թեյեր',
      'Շոկոլադ և շոկոլադե ըմպելիքներ',
      'Քաղցր հյուրասիրություն',
      'Սպասք և պարագաներ',
    ],
    title: [
      'Սուրճ, թեյ և ավելին',
      'Հատուկ սուրճեր',
      'Աղացած սուրճ',
      'Ֆիլտրով սուրճ',
      'Էսպրեսսո պոդեր',
      'Պրեմիում կապսուլներ',
      'Թեյ՝ յուրաքանչյուր պահի համար',
      'Շոկոլադե դադար',
      'Քաղցր պահեր',
      'Մատուցման արվեստը',
    ],
    note: 'Ապրանքների անվանումները վերցված են Cafés Richard-ի տեսականու ցանկերից։ Հայաստանում առկայությունը պետք է ճշտել տեղում։',
  },
  RU: {
    eyebrow: [
      'Коллекция Cafés Richard',
      'Фирменные купажи',
      'Кофейная коллекция',
      'Фильтр-кофе',
      'Кофейные поды',
      'Кофейные капсулы',
      'Чай и травяные сборы',
      'Шоколад и напитки',
      'Сладости к кофе',
      'Посуда и аксессуары',
    ],
    title: [
      'Кофе, чай и другое',
      'Особенные сорта кофе',
      'Молотый кофе',
      'Фильтр-кофе',
      'Эспрессо-поды',
      'Премиальные капсулы',
      'Чай для любого момента',
      'Шоколадная пауза',
      'Небольшие радости',
      'Искусство подачи',
    ],
    note: 'Позиции взяты из каталогов Cafés Richard. Наличие в Армении нужно уточнять локально.',
  },
} as const;

export default function CatalogPage({
  t,
  lang,
  category,
  setCategory,
  categoryKeys,
  categoryLabel,
}: Props) {
  const coffeeGridRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [indicator, setIndicator] = useState({ left: 6, width: 0 });
  const effectiveCategory = category === 'all' ? categoryKeys[0] : category;
  const products = catalogProducts.filter((item) => item.category === effectiveCategory);
  const categoryIndex = categoryKeys.indexOf(effectiveCategory);
  const heading = headingCopy[lang];

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const active = activeTabRef.current;
    if (!tabs || !active) return;
    const measure = () => setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(tabs);
    observer.observe(active);
    return () => observer.disconnect();
  }, [category, lang]);

  useEffect(() => {
    const grid = coffeeGridRef.current;
    if (!grid || products.length === 0) return;
    if (!('IntersectionObserver' in window)) {
      grid.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          grid.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, [category, products.length]);

  return (
    <main className="catalog-product-page">
      <section className="catalog-section catalog-single-section">
        <header className="catalog-editorial-heading">
          <p className="eyebrow">{heading.eyebrow[categoryIndex]}</p>
          <h1>{heading.title[categoryIndex]}</h1>
        </header>
        <p className="catalog-source-note">{heading.note}</p>
        <nav className="category-tabs" aria-label={t.selectCategory} ref={tabsRef}>
          <span
            className="category-tabs-indicator"
            aria-hidden="true"
            style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
          />
          {categoryKeys.map((key) => (
            <button
              ref={category === key ? activeTabRef : null}
              className={category === key ? 'selected' : ''}
              aria-pressed={category === key}
              key={key}
              onClick={() => setCategory(key)}
            >
              {categoryLabel(key)}
            </button>
          ))}
        </nav>
        {products.length ? (
          <div className="coffee-selection-grid" ref={coffeeGridRef}>
            {products.map((product) => (
              <article className="coffee-product-card" key={`${product.category}-${product.name}`}>
                <div className="coffee-product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="coffee-product-reveal" aria-hidden="true">
                    <span>{product.profile}</span>
                    <strong>{product.detail || product.profile}</strong>
                  </div>
                </div>
                <div className="coffee-product-meta">
                  <p>{categoryLabel(product.category)}</p>
                  <h2>{product.name}</h2>
                  <span>{product.profile}</span>
                  {product.detail && <small>{product.detail}</small>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <p className="eyebrow">{category === 'all' ? t.all : categoryLabel(category)}</p>
            <h2>{emptyCopy[lang].title}</h2>
            <p>{emptyCopy[lang].note}</p>
            <button type="button" onClick={() => setCategory('all')}>
              {emptyCopy[lang].reset}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
