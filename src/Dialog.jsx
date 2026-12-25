import { useLayoutEffect, useRef } from 'react';
import { imageUrl } from './art.js';
import { useLanguage } from './language.js';

export function Dialog({ title, onClose, children }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      id="modal"
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-inner">
        <div className="modal-head">
          <h2 id="modal-title">{t(title)}</h2>
          <button className="close" aria-label={t('close')} onClick={onClose}>
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function ItemList({ items, emptyMessage, onDetails, onRemove }) {
  const { t, local, money } = useLanguage();
  if (!items.length) return <div className="empty">{t(emptyMessage)}</div>;
  return items.map((item) => (
    <div className="cart-row" key={item.id}>
      <img src={imageUrl(item)} alt="" />
      <div className="item-info">
        <strong>
          <button onClick={() => onDetails(item)}>{local(item.name)}</button>
        </strong>
        <small>{local(item.artist)}</small>
        <p className="money">{money(item.price)}</p>
      </div>
      <button className="link" onClick={() => onRemove(item.id)}>
        {t('remove')}
      </button>
    </div>
  ));
}

export function Subtotal({ items }) {
  const { t, money } = useLanguage();
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return (
    <div className="summary">
      <span>{t('subtotal')}</span>
      <span>{money(total)}</span>
    </div>
  );
}

export function Checkout({ items, onComplete }) {
  const { t } = useLanguage();
  function submit(event) {
    event.preventDefault();
    onComplete();
  }

  return (
    <>
      <div className="notice">{t('checkoutNote')}</div>
      <form className="form" id="orderForm" autoComplete="off" onSubmit={submit}>
        <label htmlFor="customer">{t('name')}</label>
        <input id="customer" required placeholder="Sample Customer" />
        <label htmlFor="email">{t('email')}</label>
        <input id="email" type="email" required placeholder="example@example.com" />
        <label htmlFor="address">{t('address')}</label>
        <textarea id="address" required rows="3" placeholder="Sample delivery address" />
        <Subtotal items={items} />
        <button className="primary" type="submit">
          {t('place')}
        </button>
      </form>
    </>
  );
}
