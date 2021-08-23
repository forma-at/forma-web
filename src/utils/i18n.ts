import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import storage from '../utils/storage';
import translationEN from '../assets/i18n/en.json';
import translationFI from '../assets/i18n/fi.json';

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    supportedLngs: ['en', 'fi'],
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { common: translationEN },
      fi: { common: translationFI },
    },
    defaultNS: 'common',
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: storage.PREFERRED_LANGUAGE,
      caches: ['localStorage'],
    },
  });
