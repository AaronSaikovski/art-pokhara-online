import { useLanguage } from './language.js';
import { imageUrl } from './art.js';

export function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

export function AddButton({ inBag, onAdd, className }) {
  const { t } = useLanguage();
  return (
    <button className={className} disabled={inBag} onClick={onAdd}>
      {t(inBag ? 'inBag' : 'add')}
    </button>
  );
}

export function ArtworkCard({ item, saved, inBag, onSave, onAdd, onDetails }) {
  const { t, local, money } = useLanguage();
  const title = local(item.name);
  return (
    <article className="art-card">
      <div className="picture">
        <button onClick={onDetails}>
          <img src={imageUrl(item)} alt={title} />
        </button>
        <button
          className={saved ? 'heart saved' : 'heart'}
          aria-pressed={saved}
          aria-label={`${t('saved')}: ${title}`}
          onClick={onSave}
        >
          <Heart />
        </button>
      </div>
      <div className="card-body">
        <div className="card-title">
          <button onClick={onDetails}>{title}</button>
          <span className="money">{money(item.price)}</span>
        </div>
        <p className="artist-name">{local(item.artist)}</p>
        <p className="spec">
          {local(item.medium)} · {item.size}
        </p>
        <AddButton className="add" inBag={inBag} onAdd={onAdd} />
      </div>
    </article>
  );
}

export function ArtworkDetails({ item, inBag, onAdd }) {
  const { t, local, money } = useLanguage();
  return (
    <div className="detail">
      <img src={imageUrl(item)} alt={local(item.name)} />
      <div>
        <h2>{local(item.name)}</h2>
        <p>{local(item.artist)}</p>
        <p>{local(item.desc)}</p>
        <p>
          {t('medium')}: {local(item.medium)}
          <br />
          {t('dimensions')}: {item.size}
          <br />
          {t('category')}: {t(item.cat)}
        </p>
        <p className="money">{money(item.price)}</p>
        <div className="notice">{t('sampleDetail')}</div>
        <AddButton className="primary" inBag={inBag} onAdd={onAdd} />
      </div>
    </div>
  );
}
