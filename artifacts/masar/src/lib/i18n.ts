import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Every file in ../locales is a namespace exporting { en, ar }.
const files = import.meta.glob<{ default: { en: object; ar: object } }>('../locales/*.ts', { eager: true });
const en: Record<string, object> = {};
const ar: Record<string, object> = {};
for (const [path, mod] of Object.entries(files)) {
  const ns = path.split('/').pop()!.replace('.ts', '');
  en[ns] = mod.default.en;
  ar[ns] = mod.default.ar;
}

export type Lang = 'en' | 'ar';
const stored = localStorage.getItem('masar.lang');
const initial: Lang = stored === 'ar' || stored === 'en' ? stored : navigator.language.startsWith('ar') ? 'ar' : 'en';

function apply(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
i18n.use(initReactI18next).init({
  resources: { en, ar }, lng: initial, fallbackLng: 'en', defaultNS: 'core',
  ns: Object.keys(en), interpolation: { escapeValue: false },
});
apply(initial);
i18n.on('languageChanged', (l) => { apply(l as Lang); localStorage.setItem('masar.lang', l); });

export default i18n;
