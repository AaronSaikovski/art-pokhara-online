import { useState } from 'react';
import { art, categories, imageUrl, priceBands } from './art.js';
import { dict } from './translations.js';
import { useLanguage } from './language.js';
import { ArtworkCard } from './Artwork.jsx';

export const initialFilters = { query: '', artist: null, category: 'all', price: 'anyPrice' };

const searchText = new Map(
  art.map((item) => [
    item.id,
    [...item.name, ...item.artist, ...item.medium, ...item.desc, ...dict[item.cat]]
      .join(' ')
      .toLowerCase(),
  ]),
);

function filterArt({ query, artist, category, price }, sort) {
  const term = query.trim().toLowerCase();
  const items = art.filter((item) => {
    if (category !== 'all' && item.cat !== category) return false;
    if (artist && item.artist[0] !== artist[0]) return false;
    if (term && !searchText.get(item.id).includes(term)) return false;
    return price === 'anyPrice' || item.priceBand === price;
  });
  if (sort !== 'featuredSort') {
    const direction = sort === 'asc' ? 1 : -1;
    items.sort((a, b) =>
      direction * (priceBands.indexOf(a.priceBand) - priceBands.indexOf(b.priceBand))
    );
  }
  return items;
}

export function Catalog({ filters, setFilters, cart, favs, onAdd, onSave, onDetails, onCommission }) {
  const { t, local } = useLanguage();
  const [sort, setSort] = useState('featuredSort');
  const { query, artist, category, price } = filters;
  const items = filterArt(filters, sort);
  const active = query || artist || category !== 'all' || price !== 'anyPrice';

  return (
    <section id="shop" className="catalog">
      <div className="section-top">
        <div>
          <p className="kicker">{t('collection')}</p>
          <h2>{t('find')}</h2>
        </div>
        <span className="demo">{t('sample')}</span>
      </div>
      <div className="toolbar">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            id="search"
            placeholder={t('search')}
            aria-label={t('search')}
            value={query}
            onChange={(event) => setFilters({ ...filters, query: event.target.value })}
          />
        </label>
        <select
          id="price"
          aria-label={t('priceFilter')}
          value={price}
          onChange={(event) => setFilters({ ...filters, price: event.target.value })}
        >
          {['anyPrice', ...priceBands].map((key) => (
            <option key={key} value={key}>
              {t(key)}
            </option>
          ))}
        </select>
        <select
          id="sort"
          aria-label={t('sortArt')}
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          {['featuredSort', 'asc', 'desc'].map((key) => (
            <option key={key} value={key}>
              {t(key)}
            </option>
          ))}
        </select>
      </div>
      <div id="categories" className="categories">
        {categories.map((key) => (
          <button
            key={key}
            className={category === key ? 'chip active' : 'chip'}
            aria-pressed={category === key}
            onClick={() => setFilters({ ...filters, category: key, artist: null })}
          >
            {t(key)}
          </button>
        ))}
        <button className="chip commission" aria-haspopup="dialog" onClick={onCommission}>
          {t('commission')}
        </button>
      </div>
      <div className="results">
        <span id="resultCount" aria-live="polite">
          {items.length} {t('works')}
          {artist && ` · ${local(artist)}`}
        </span>
        {active && (
          <button id="clear" className="link" onClick={() => setFilters(initialFilters)}>
            {t('clear')}
          </button>
        )}
      </div>
      <div id="grid" className="grid">
        {items.length === 0 && <div className="empty">{t('noResults')}</div>}
        {items.map((item) => (
          <ArtworkCard
            key={item.id}
            item={item}
            inBag={cart.includes(item.id)}
            saved={favs.includes(item.id)}
            onAdd={() => onAdd(item.id)}
            onSave={() => onSave(item.id)}
            onDetails={() => onDetails(item)}
          />
        ))}
      </div>
    </section>
  );
}

const artists = art.slice(0, 3).map((item) => ({
  item,
  count: art.filter((work) => work.artist[0] === item.artist[0]).length,
}));

export function Artists({ onSelect }) {
  const { t, local } = useLanguage();
  return (
    <section id="artists" className="artist-section">
      <div className="section-top">
        <div>
          <p className="kicker">{t('artistsKicker')}</p>
          <h2>{t('meet')}</h2>
        </div>
      </div>
      <p>{t('artistDesc')}</p>
      <div id="artistGrid" className="artist-grid">
        {artists.map(({ item, count }) => (
          <button className="artist-tile" key={item.id} onClick={() => onSelect(item.artist)}>
            <img src={imageUrl(item)} alt="" />
            <span>
              <strong>{local(item.artist)}</strong>
              <small>
                {t('artistFilter')} · {count} {t('works')}
              </small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
