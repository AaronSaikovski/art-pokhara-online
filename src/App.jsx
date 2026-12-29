import { useEffect, useState } from 'react';
import { Language, useLanguage } from './language.js';
import { artworkIds, useStoredState } from './storage.js';
import { art } from './art.js';
import { Header, Hero, About, Footer } from './Page.jsx';
import Contact from './Contact.jsx';
import { Catalog, Artists, initialFilters } from './Catalog.jsx';
import { ArtworkDetails } from './Artwork.jsx';
import { Dialog, ItemList, Checkout } from './Dialog.jsx';
import { Enquiry } from './Enquiry.jsx';

export default function App() {
  const [lang, setLang] = useStoredState('amrit-lang', (value) => (value === 1 ? 1 : 0));
  useEffect(() => {
    document.documentElement.lang = lang ? 'ne' : 'en';
  }, [lang]);

  return (
    <Language value={lang}>
      <Gallery onToggle={() => setLang(1 - lang)} />
    </Language>
  );
}

function Gallery({ onToggle }) {
  const { t } = useLanguage();
  const [cart, setCart] = useStoredState('amrit-cart', artworkIds);
  const [favs, setFavs] = useStoredState('amrit-favs', artworkIds);
  const [filters, setFilters] = useState(initialFilters);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  function explore(artist = null) {
    setFilters({ ...initialFilters, artist });
    if (window.location.hash === '#shop') {
      document.getElementById('shop').scrollIntoView();
    } else {
      window.location.hash = 'shop';
    }
  }

  function add(id) {
    if (cart.includes(id)) return;
    setCart([...cart, id]);
    setToast({ key: 'added' });
  }

  function toggleSaved(id) {
    const saved = favs.includes(id);
    setFavs(saved ? favs.filter((value) => value !== id) : [...favs, id]);
    setToast({ key: saved ? 'unsavedMsg' : 'savedMsg' });
  }

  function showDetails(item) {
    setModal({ view: 'details', item });
  }

  function close() {
    setModal(null);
  }

  function complete() {
    setCart([]);
    setModal({ view: 'done' });
  }

  function dialogContent() {
    const { view, item } = modal;
    if (view === 'commission') return <Enquiry />;
    if (view === 'details') {
      return (
        <ArtworkDetails item={item} inBag={cart.includes(item.id)} onAdd={() => add(item.id)} />
      );
    }
    const resume = (
      <button className="primary" onClick={close}>
        {t('continue')}
      </button>
    );
    if (view === 'done')
      return (
        <>
          <p>{t('doneDesc')}</p>
          {resume}
        </>
      );

    const saved = view === 'saved';
    const ids = saved ? favs : cart;
    const items = art.filter((work) => ids.includes(work.id));
    if (view === 'checkoutTitle') return <Checkout onComplete={complete} />;
    return (
      <>
        <ItemList
          items={items}
          emptyMessage={saved ? 'emptySaved' : 'emptyBag'}
          onDetails={showDetails}
          onRemove={saved ? toggleSaved : (id) => setCart(cart.filter((value) => value !== id))}
        />
        {!saved && items.length > 0 ? (
          <button className="primary" onClick={() => setModal({ view: 'checkoutTitle' })}>
            {t('checkout')}
          </button>
        ) : (
          resume
        )}
      </>
    );
  }

  return (
    <>
      <title>{`${t('brand')} ${t('online')}`}</title>
      <meta name="description" content={t('siteDescription')} />
      <Header
        count={cart.length}
        onToggle={onToggle}
        onDiscover={() => setFilters(initialFilters)}
        onSaved={() => setModal({ view: 'saved' })}
        onCart={() => setModal({ view: 'yourBag' })}
      />
      <main>
        <Hero onExplore={() => explore()} />
        <Catalog
          filters={filters}
          setFilters={setFilters}
          cart={cart}
          favs={favs}
          onAdd={add}
          onSave={toggleSaved}
          onDetails={showDetails}
          onCommission={() => setModal({ view: 'commission' })}
        />
        <Artists onSelect={explore} />
        <About />
        <Contact />
      </main>
      <Footer onToggle={onToggle} />
      {modal && (
        <Dialog key={modal.view} title={modal.view} onClose={close}>
          {dialogContent()}
        </Dialog>
      )}
      <div id="toast" role="status" aria-live="polite" className={toast ? 'show' : ''}>
        {toast && t(toast.key)}
      </div>
    </>
  );
}
