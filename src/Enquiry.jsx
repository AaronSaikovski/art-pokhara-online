import { useLanguage } from './language.js';

const email = 'test@testemail.com';
const whatsapp = '123456';

export function GalleryContact({ subject }) {
  const { t } = useLanguage();
  return (
    <div className="gallery-contact">
      <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>{email}</a>
      <span>WhatsApp: {whatsapp}</span>
      <small>{t('demoContact')}</small>
    </div>
  );
}

export function Enquiry({ item }) {
  const { t, local } = useLanguage();
  const subject = item ? `${t('enquiryTitle')}: ${local(item.name)}` : t('commission');
  return (
    <div className="notice">
      {item && <strong>{t('enquiryTitle')}</strong>}
      <p>{t(item ? 'enquiryIntro' : 'commissionIntro')}</p>
      <GalleryContact subject={subject} />
    </div>
  );
}
