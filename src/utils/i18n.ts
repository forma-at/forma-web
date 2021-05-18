import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import storage from '../utils/storage';
import translationEN from '../assets/i18n/en.json';
import translationFI from '../assets/i18n/fi.json';

export const resources = {
  en: { common: translationEN },
  fi: { common: translationFI },
};

export const supportedLanguages = Object.keys(resources);

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources,
    defaultNS: 'common',
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: storage.PREFERRED_LANGUAGE,
      caches: ['localStorage'],
    },
  });
