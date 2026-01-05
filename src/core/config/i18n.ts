import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

import { LOCALE_STORAGE, LOCALES } from '@app/core/constants/locale';
import translationEn from '@app/core/locales/en.json';
import translationVi from '@app/core/locales/vi.json';

const localeStorage = localStorage.getItem(LOCALE_STORAGE);

const resources = {
  en: { translation: translationEn },
  vi: { translation: translationVi },
};

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: localeStorage ?? LOCALES.VI,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
