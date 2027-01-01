import { useTranslation } from 'react-i18next';

const src = (kind: 'logo' | 'mark', lang: string, tone: 'color' | 'on-calypso' | 'white') =>
  `${import.meta.env.BASE_URL}brand/masar-${kind}-${lang}-${tone}.svg`;

export function Logo({ tone = 'color', height = 28 }: { tone?: 'color' | 'on-calypso' | 'white'; height?: number }) {
  const { i18n } = useTranslation();
  return <img src={src('logo', i18n.language, tone)} alt={i18n.language === 'ar' ? 'مسار' : 'Masar'} style={{ height }} />;
}
/** The brand art: the mark, large and cropped by its container. Decorative. */
export function Mark({ tone = 'color', size = 56, className = '' }: { tone?: 'color' | 'on-calypso' | 'white'; size?: number; className?: string }) {
  const { i18n } = useTranslation();
  return <img src={src('mark', i18n.language, tone)} alt="" aria-hidden="true" style={{ width: size }} className={className} />;
}
export function LanguageButton({ className = '' }: { className?: string }) {
  const { i18n } = useTranslation();
  const next = i18n.language === 'ar' ? 'en' : 'ar';
  return (
    <button type="button" lang={next} onClick={() => { localStorage.setItem('masar.lang.chosen', '1'); void i18n.changeLanguage(next); }}
      className={`min-h-11 rounded-[10px] px-3 font-medium text-calypso ${className}`}>
      {next === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
