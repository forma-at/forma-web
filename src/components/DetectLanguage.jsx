import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../utils/i18n';
import FormaLoading from './FormaLoading';

const DetectLanguage = ({ children }) => {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const pathname = window.location.pathname;
    const language = pathname.split('/')[1];
    if (supportedLanguages.includes(language)) {
      i18n.changeLanguage(language).then(() => {
        const pathWithoutLanguage = `/${pathname.split('/').slice(2).join('/')}`;
        window.location.replace(pathWithoutLanguage);
      });
    } else {
      setLoading(false);
    }
  }, [i18n]);

  if (loading) {
    return <FormaLoading></FormaLoading>;
  } else {
    return children;
  }

};

export default DetectLanguage;
