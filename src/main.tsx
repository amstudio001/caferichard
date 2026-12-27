import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import './fonts.css';
import './style.css';

import type { Category, Lang, Page } from './types';
import { businessImages, businesses, categoryKeys, pages } from './data';
import { copy } from './translations';
import { aboutLabels } from './about-content';
import HomePage from './pages/HomePage';
import StoryPage from './pages/StoryPage';
import AboutDetailPage from './pages/AboutDetailPage';
import AboutUsPage from './pages/AboutUsPage';
import ArmeniaPage from './pages/ArmeniaPage';
import AboutNavigation from './components/AboutNavigation';
import { editorialCopy } from './editorial-copy';
import CommitmentsPage from './pages/CommitmentsPage';
import CoffeePage from './pages/CoffeePage';
import CatalogPage from './pages/CatalogPage';
import FindCoffeePage from './pages/FindCoffeePage';
import SolutionsPage from './pages/SolutionsPage';
import SolutionDetailPage from './pages/SolutionDetailPage';
import ContactPage from './pages/ContactPage';
import PartnersPage from './pages/PartnersPage';
import { contactDetails, hasContactEmail } from './contact-details';
import { SiteFooter } from './components/PageSections';

const languageNames: Record<Lang, string> = { EN: 'English', HY: 'Հայերեն', RU: 'Русский' };

function App() {
  const [showOpeningScreen, setShowOpeningScreen] = useState(true);
  const [openingScreenLeaving, setOpeningScreenLeaving] = useState(false);
  const [lang, setLang] = useState<Lang>('EN');
  const [page, setPage] = useState<Page>(routeFromPath());
  const [solution, setSolution] = useState(solutionFromPath());
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuClosing, setMobileMenuClosing] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<string | null>(null);
  const [mobilePanelClosing, setMobilePanelClosing] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [form, setForm] = useState({
    activity: '',
    businessName: '',
    postal: '',
    city: '',
    country: '',
    firstName: '',
    lastName: '',
    phone: '',
    mobile: '',
    email: '',
    project: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const t = copy[lang];

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setOpeningScreenLeaving(true), 1200);
    const removeTimer = window.setTimeout(() => setShowOpeningScreen(false), 1600);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  function routeFromPath(): Page {
    const key = location.pathname.split('/').filter(Boolean)[0] || 'home';
    return pages.includes(key as Page) ? (key as Page) : 'home';
  }
  function solutionFromPath(): string | null {
    const segments = location.pathname.split('/').filter(Boolean);
    return segments[0] === 'solutions' &&
      businesses.includes(segments[1] as (typeof businesses)[number])
      ? segments[1]
      : null;
  }
  useEffect(() => {
    const pop = () => {
      setPage(routeFromPath());
      setSolution(solutionFromPath());
    };
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenNav(null);
        setMobileMenuOpen(false);
        setLocaleOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === 'HY' ? 'hy' : lang === 'RU' ? 'ru' : 'en';
    const title = (
      {
        home: 'Let’s cultivate the art of French coffee',
        about: aboutLabels[lang].about,
        story: 'Our story',
        armenia: {
          EN: 'Cafés Richard in Armenia',
          HY: 'Cafés Richard-ը Հայաստանում',
          RU: 'Cafés Richard в Армении',
        }[lang],
        international: aboutLabels[lang].international,
        retail: aboutLabels[lang].retail,
        'coffee-academy': aboutLabels[lang]['coffee-academy'],
        commitments: 'Responsible commitments',
        partners: t.partners,
        coffee: 'Our coffee',
        products: 'Coffee, tea & chocolate',
        'find-your-coffee': 'Find your coffee',
        solutions: 'Professional solutions',
        contact: 'Contact us',
      } as Record<Page, string>
    )[page];
    document.title = `${page === 'solutions' && solution ? t[solution] : title} | Cafés Richard Armenia`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content =
        page === 'solutions' && solution
          ? t[`businessDetail_${solution}`]
          : page === 'solutions'
            ? t.solutionsIntro
            : t.heroLabel;
    }
  }, [page, lang, solution]);
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(anchor))?.scrollIntoView({ block: 'start' });
      });
      setOpenNav(null);
      setMobileMenuOpen(false);
      setLocaleOpen(false);
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    setOpenNav(null);
    setLocaleOpen(false);
  }, [page, solution]);

  const go = (next: Page) => {
    history.pushState({}, '', next === 'home' ? '/' : `/${next}`);
    setPage(next);
    setSolution(null);
    setOpenNav(null);
    setMobileMenuOpen(false);
    setLocaleOpen(false);
  };
  const openBusiness = (business: string) => {
    if (!business) {
      history.pushState({}, '', '/solutions');
      setSolution(null);
    } else if (businesses.includes(business as (typeof businesses)[number])) {
      history.pushState({}, '', `/solutions/${business}`);
      setSolution(business);
    }
    setPage('solutions');
    setOpenNav(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const closeMobilePanel = () => {
    if (!mobilePanel || mobilePanelClosing) return;
    setMobilePanelClosing(true);
    window.setTimeout(() => {
      setMobilePanel(null);
      setMobilePanelClosing(false);
    }, 280);
  };
  const closeMobileMenu = () => {
    if (!mobileMenuOpen || mobileMenuClosing) return;
    setMobileMenuClosing(true);
    window.setTimeout(() => {
      setMobileMenuOpen(false);
      setMobileMenuClosing(false);
      setMobilePanel(null);
      setOpenNav(null);
    }, 280);
  };
  const changeLanguage = (next: Lang) => {
    setLang(next);
    setLocaleOpen(false);
    setErrors((old) =>
      Object.fromEntries(
        Object.keys(old).flatMap((key) => {
          const value = form[key as keyof typeof form].trim();
          if (!value) return [[key, copy[next].required]];
          if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            return [[key, copy[next].emailInvalid]];
          return [];
        }),
      ),
    );
    setNotice('');
  };
  const categoryLabel = (key: Category) => t.categoryNames.split('|')[categoryKeys.indexOf(key)];
  const clickTo = (key: Page, label: string) => (
    <button className="arrow-link" onClick={() => go(key)}>
      {label}
      <ArrowRight aria-hidden="true" />
    </button>
  );
  const navGroup = (key: string, label: string, items: React.ReactNode) => (
    <div
      className={`nav-group nav-group-${key} ${openNav === key ? 'is-open' : ''}`}
      key={key}
      onFocus={() => { if (key === 'about') setOpenNav(key); }}
      onBlur={(event) => {
        if (key === 'about' && !event.currentTarget.contains(event.relatedTarget))
          setOpenNav((current) => current === key ? null : current);
      }}
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover) and (min-width: 651px)').matches) setOpenNav(key);
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover) and (min-width: 651px)').matches)
          setOpenNav((current) => (current === key ? null : current));
      }}
    >
      <button
        className="nav-trigger"
        aria-expanded={openNav === key}
        onClick={() => {
          if (window.matchMedia('(max-width: 650px)').matches) {
            setOpenNav(key);
            return;
          }
          if (key === 'solutions') go('solutions');
          else if (key === 'products') go('coffee');
          else if (key === 'about') go('about');
          else setOpenNav((current) => (current === key ? null : key));
        }}
      >
        {label}
        <ChevronDown aria-hidden="true" />
      </button>
      <div className="nav-dropdown" role="region" aria-label={label}>
        {items}
      </div>
    </div>
  );
  const languageControl = (
    <div className="language-control">
      <button
        className="language-trigger"
        type="button"
        aria-label={`Current language: ${languageNames[lang]}`}
        aria-haspopup="menu"
        aria-expanded={localeOpen}
        aria-controls="language-options"
        onClick={() => setLocaleOpen((open) => !open)}
      >
        <span>{lang}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {localeOpen && (
        <div className="language-options" id="language-options" role="menu" aria-label="Language">
          {(['EN', 'HY', 'RU'] as Lang[]).map((item) => (
            <button
              key={item}
              type="button"
              role="menuitemradio"
              aria-label={languageNames[item]}
              aria-checked={lang === item}
              onClick={() => changeLanguage(item)}
            >
              <span>{item}</span>
              <small>{languageNames[item]}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
  const header = (
    <header
      className={`site-header ${mobileMenuOpen ? 'is-mobile-menu-open' : ''} ${mobileMenuClosing ? 'is-mobile-menu-closing' : ''}`}
    >
      <button className="brand" aria-label="Cafés Richard home" onClick={() => go('home')}>
        <img src="/brand/logos/logo-cafes-richard.png" alt="Cafés Richard — Maison Richard, 1892" />
      </button>
      <nav className="primary-nav" aria-label="Main navigation">
        {navGroup(
          'solutions',
          t.pro,
          <div className="pro-mega-grid">
            <section className="mega-businesses">
              <h2>{t.forBusiness}</h2>
              <div className="mega-business-grid">
                {businesses.map((key) => (
                  <button className="mega-image-link" key={key} onClick={() => openBusiness(key)}>
                    <img
                      src={businessImages[key]}
                      alt=""
                    />
                    <span>
                      {t[key]}
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>,
        )}
        {navGroup(
          'products',
          t.products,
          <div className="product-mega-grid">
            <section className="mega-menu-column">
              <h2>{t.menuCoffee}</h2>
              <button className="mega-text-link" onClick={() => go('coffee')}>
                {t.coffeePageTitle}
              </button>
              <button className="mega-text-link" onClick={() => go('find-your-coffee')}>
                {lang === 'HY'
                  ? 'Գտեք ձեր սուրճը'
                  : lang === 'RU'
                    ? 'Подберите свой кофе'
                    : 'Find your coffee'}
              </button>
              {categoryKeys.slice(0, 4).map((key) => (
                <button
                  className="mega-text-link"
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    go('products');
                  }}
                >
                  {categoryLabel(key)}
                </button>
              ))}
            </section>
            <section className="mega-menu-column">
              <h2>{t.menuTea}</h2>
              {categoryKeys.slice(4, 5).map((key) => (
                <button
                  className="mega-text-link"
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    go('products');
                  }}
                >
                  {categoryLabel(key)}
                </button>
              ))}
            </section>
            <section className="mega-menu-column">
              <h2>{t.menuChocolate}</h2>
              {categoryKeys.slice(5, 6).map((key) => (
                <button
                  className="mega-text-link"
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    go('products');
                  }}
                >
                  {categoryLabel(key)}
                </button>
              ))}
            </section>
            <section className="mega-menu-column">
              <h2>{t.menuSweets}</h2>
              {categoryKeys.slice(6, 7).map((key) => (
                <button
                  className="mega-text-link"
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    go('products');
                  }}
                >
                  {categoryLabel(key)}
                </button>
              ))}
            </section>
            <section className="mega-menu-column">
              <h2>{t.menuAccessories}</h2>
              {categoryKeys.slice(7).map((key) => (
                <button
                  className="mega-text-link"
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    go('products');
                  }}
                >
                  {categoryLabel(key)}
                </button>
              ))}
            </section>
          </div>,
        )}
        {navGroup(
          'about',
          t.aboutUs,
          <AboutNavigation lang={lang} t={t} onNavigate={go} />,
        )}
        <button className="nav-trigger nav-career-link" onClick={() => go('contact')}>
          {t.career}
        </button>
      </nav>
      {(mobileMenuOpen || mobileMenuClosing) && (
        <div className={`mobile-menu-drawer ${mobileMenuClosing ? 'is-closing' : ''}`}>
          <nav className="mobile-main-menu" aria-label="Mobile navigation">
            <button type="button" onClick={() => setMobilePanel('solutions')}>
              <span>{t.pro}</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setMobilePanel('products')}>
              <span>{t.products}</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setMobilePanel('about')}>
              <span>{t.aboutUs}</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go('contact')}>
              <span>{t.career}</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <div className="mobile-menu-actions">
              <div className="mobile-language-control">
                <span className="mobile-menu-label">Language</span>
                <div className="mobile-language-options">
                  {(['EN', 'HY', 'RU'] as Lang[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={lang === item ? 'is-active' : ''}
                      aria-pressed={lang === item}
                      onClick={() => changeLanguage(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <button className="mobile-contact-button" type="button" onClick={() => go('contact')}>
                {t.contact}
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </nav>
          {mobilePanel && (
            <div className={`mobile-submenu-panel ${mobilePanelClosing ? 'is-closing' : ''}`}>
              <button className="mobile-panel-back" type="button" onClick={closeMobilePanel}>
                <ArrowRight aria-hidden="true" />
                <span>
                  {mobilePanel === 'solutions'
                    ? t.pro
                    : mobilePanel === 'products'
                      ? t.products
                      : t.aboutUs}
                </span>
              </button>
              {mobilePanel === 'solutions' && (
                <div className="mobile-submenu-list">
                  {businesses.map((key) => (
                    <button key={key} type="button" onClick={() => openBusiness(key)}>
                      <span>{t[key]}</span>
                      <ArrowRight />
                    </button>
                  ))}
                </div>
              )}
              {mobilePanel === 'products' && (
                <div className="mobile-submenu-list">
                  <button type="button" onClick={() => go('find-your-coffee')}>
                    <span>
                      {lang === 'HY'
                        ? 'Գտեք ձեր սուրճը'
                        : lang === 'RU'
                          ? 'Подберите свой кофе'
                          : 'Find your coffee'}
                    </span>
                    <ArrowRight />
                  </button>
                  <button type="button" onClick={() => go('coffee')}>
                    <span>{t.coffeePageTitle}</span>
                    <ArrowRight />
                  </button>
                  {categoryKeys.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setCategory(key);
                        go('products');
                      }}
                    >
                      <span>{categoryLabel(key)}</span>
                      <ArrowRight />
                    </button>
                  ))}
                </div>
              )}
              {mobilePanel === 'about' && (
                <AboutNavigation lang={lang} t={t} onNavigate={go} mobile />
              )}
            </div>
          )}
        </div>
      )}
      <div className="header-actions">
        {languageControl}
        <button
          className="menu-button"
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileMenuOpen}
          onClick={() => {
            if (mobileMenuOpen) closeMobileMenu();
            else {
              setMobilePanel(null);
              setMobilePanelClosing(false);
              setMobileMenuOpen(true);
              setOpenNav(null);
            }
          }}
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <button className="contact-button" onClick={() => go('contact')}>
          {t.contact}
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </header>
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const required = ['lastName', 'email', 'project'];
    const next: Record<string, string> = {};
    required.forEach((key) => {
      if (!form[key as keyof typeof form].trim()) next[key] = t.required;
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t.emailInvalid;
    setErrors(next);
    setNotice('');
    if (Object.keys(next).length || !hasContactEmail) return;
    const body = [
      `${t.lastName}: ${form.lastName}`,
      ...(form.businessName ? [`${t.businessName}: ${form.businessName}`] : []),
      ...(form.activity ? [`${t.activity}: ${t[form.activity] || form.activity}`] : []),
      `${t.email}: ${form.email}`,
      '',
      form.project,
    ].join('\n');
    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent('Cafés Richard Armenia')}&body=${encodeURIComponent(body)}`;
    setNotice(
      lang === 'RU'
        ? 'Черновик передан почтовому приложению.'
        : lang === 'HY'
          ? 'Սևագիրը փոխանցվել է փոստային հավելվածին։'
          : 'Draft handed to your email application.',
    );
  }
  const content: Record<Page, React.ReactNode> = {
    home: (
      <HomePage
        t={t}
        lang={lang}
        businesses={businesses}
        openBusiness={openBusiness}
        clickTo={clickTo}
        openCommitments={() => go('commitments')}
      />
    ),
    commitments: <CommitmentsPage lang={lang} onContact={() => go('contact')} />,
    partners: <PartnersPage t={t} lang={lang} onContact={() => go('contact')} />,
    story: <StoryPage t={t} lang={lang} onNavigate={go} />,
    armenia: <ArmeniaPage lang={lang} onNavigate={go} />,
    about: (
      <AboutUsPage
        lang={lang}
        onNavigate={go}
        onCareer={() => {
          setForm((old) => ({ ...old, project: old.project || editorialCopy[lang].careerSubject }));
          go('contact');
        }}
      />
    ),
    international: (
      <AboutDetailPage kind="international" lang={lang} onNavigate={go} actionLabel={t.contact} />
    ),
    retail: (
      <AboutDetailPage
        kind="retail"
        lang={lang}
        onNavigate={() => {
          setCategory('all');
          go('products');
        }}
        actionLabel={t.ourProducts}
      />
    ),
    'coffee-academy': (
      <AboutDetailPage kind="coffee-academy" lang={lang} onNavigate={go} actionLabel={t.contact} />
    ),
    coffee: (
      <CoffeePage
        t={t}
        lang={lang}
        clickTo={clickTo}
        openCategory={(key) => {
          setCategory(key);
          go('products');
        }}
      />
    ),
    products: (
      <CatalogPage
        t={t}
        lang={lang}
        category={category}
        setCategory={setCategory}
        categoryKeys={categoryKeys}
        categoryLabel={categoryLabel}
      />
    ),
    'find-your-coffee': (
      <FindCoffeePage
        lang={lang}
        onBrowse={() => {
          setCategory('coffeeBeans');
          go('products');
        }}
      />
    ),
    solutions: solution ? (
      <SolutionDetailPage
        t={t}
        lang={lang}
        businesses={businesses}
        business={solution}
        openBusiness={openBusiness}
        onContact={(activity) => {
          setForm((old) => ({ ...old, activity }));
          go('contact');
        }}
      />
    ) : (
      <SolutionsPage t={t} businesses={businesses} onOpenBusiness={openBusiness} />
    ),
    contact: (
      <ContactPage
        t={t}
        lang={lang}
        form={form}
        setForm={setForm}
        errors={errors}
        notice={notice}
        onSubmit={submit}
      />
    ),
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {header}
      <main id="main-content" key={`${page}-${solution ?? ''}`}>
        {content[page]}
      </main>
      <SiteFooter
        t={t}
        lang={lang}
        go={go}
        businesses={businesses}
        openBusiness={openBusiness}
        onLanguageChange={changeLanguage}
        onCategory={(key) => {
          setCategory(key);
          go('products');
        }}
      />
      {showOpeningScreen && (
        <div
          className={`opening-screen${openingScreenLeaving ? ' is-leaving' : ''}`}
          aria-hidden="true"
        >
          <img src="/brand/logos/logo2.png" alt="" />
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
