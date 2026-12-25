import { useLayoutEffect, useRef } from 'react';
import { art, imageUrl } from './art.js';
import { Heart } from './Artwork.jsx';
import { useLanguage } from './language.js';
import { useStoredState } from './storage.js';

function Brand() {
  const { t } = useLanguage();
  return (
    <a className="brand" href="#top">
      <span className="mark" aria-hidden="true">
        आ
      </span>
      <span>
        {t('brand')} <span className="brand-accent">{t('online')}</span>
      </span>
    </a>
  );
}

function LanguageButton({ id, onToggle }) {
  const { lang } = useLanguage();
  return (
    <button id={id} className="language" onClick={onToggle}>
      {lang ? 'English' : 'नेपाली'}
    </button>
  );
}

function ThemePicker() {
  const { t } = useLanguage();
  const [theme, setTheme] = useStoredState('amrit-theme', (value) =>
    value === 'light' || value === 'dark' ? value : 'system'
  );

  useLayoutEffect(() => {
    const root = document.documentElement;
    const system = theme === 'system' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function applyTheme() {
      root.dataset.theme = system ? (system.matches ? 'dark' : 'light') : theme;
    }
    applyTheme();
    system?.addEventListener('change', applyTheme);
    return () => {
      system?.removeEventListener('change', applyTheme);
      root.removeAttribute('data-theme');
    };
  }, [theme]);

  return (
    <label className="theme-picker" title={`${t('theme')}: ${t(theme)}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {theme === 'system' && (
          <>
            <rect x="2" y="4" width="20" height="13" rx="2" />
            <path d="M12 17v4m-4 0h8" />
          </>
        )}
        {theme === 'light' && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        )}
        {theme === 'dark' && <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />}
      </svg>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="m2 4 4 4 4-4" />
      </svg>
      <select aria-label={t('theme')} value={theme} onChange={(event) => setTheme(event.target.value)}>
        <option value="system">{t('system')}</option>
        <option value="light">{t('light')}</option>
        <option value="dark">{t('dark')}</option>
      </select>
    </label>
  );
}

export function Header({ count, onToggle, onDiscover, onSaved, onCart }) {
  const { t } = useLanguage();
  const header = useRef(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const measure = () =>
      root.style.setProperty('--header-height', `${header.current.offsetHeight}px`);
    const observer = new ResizeObserver(measure);
    observer.observe(header.current);
    measure();
    // On direct visits the fragment target only exists after React mounts.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('main section')) target.scrollIntoView({ behavior: 'instant' });
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-height');
    };
  }, []);

  return (
    <header ref={header}>
      <div className="topbar">
        <Brand />
        <nav>
          <a href="#shop" onClick={onDiscover}>
            {t('discover')}
          </a>
          <a href="#artists">{t('artists')}</a>
          <a href="#about">{t('about')}</a>
          <a href="#contact">{t('contact')}</a>
        </nav>
        <div className="head-actions">
          <LanguageButton id="lang" onToggle={onToggle} />
          <ThemePicker />
          <button id="favBtn" className="icon-button" aria-label={t('saved')} onClick={onSaved}>
            <Heart />
          </button>
          <button
            id="cartBtn"
            className="cart-button"
            aria-label={`${t('bag')} ${count}`}
            onClick={onCart}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l2 13H3L5 8zM8 8V6a4 4 0 0 1 8 0v2" />
            </svg>
            <span className="bag-label">{t('bag')}</span>
            <span id="count">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

const featured = art.find((item) => item.id === 1);

export function Hero({ onExplore }) {
  const { t, local } = useLanguage();
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="dot" />
          {t('eyebrow')}
        </div>
        <h1>{t('hero')}</h1>
        <p>{t('heroDesc')}</p>
        <button className="primary" onClick={onExplore}>
          {t('explore')}
        </button>
        <div className="hero-foot">{t('heroFoot')}</div>
      </div>
      <div className="hero-art">
        <img src={imageUrl(featured)} alt={local(featured.desc)} />
        <div className="hero-art-label">
          <span>{t('featured')}</span>
          <strong>{local(featured.name)}</strong>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="about-section">
      <div>
        <p className="kicker">{t('aboutKicker')}</p>
        <h2>{t('aboutTitle')}</h2>
      </div>
      <p>{t('aboutDesc')}</p>
    </section>
  );
}

export function Footer({ onToggle }) {
  const { t } = useLanguage();
  return (
    <footer>
      <Brand />
      <span>{t('footer')}</span>
      <LanguageButton id="footerLang" onToggle={onToggle} />
    </footer>
  );
}
