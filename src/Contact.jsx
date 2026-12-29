import { useLanguage } from './language.js';
import { GalleryContact } from './Enquiry.jsx';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div>
        <p className="kicker">{t('contact')}</p>
        <h2 id="contact-title">{t('contactTitle')}</h2>
        <p className="contact-copy">{t('contactIntro')}</p>
        <GalleryContact subject={t('contactTitle')} />
      </div>
      <div className="form">
        <div className="contact-fields">
          <label>
            {t('name')}
            <input name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            {t('email')}
            <input name="email" type="email" autoComplete="email" maxLength={254} />
          </label>
        </div>
        <label>
          {t('message')}
          <textarea name="message" rows="5" maxLength={2000} />
        </label>
        <button className="primary" type="button" disabled>
          {t('sendMessage')}
        </button>
      </div>
    </section>
  );
}
