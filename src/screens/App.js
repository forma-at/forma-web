import React from 'react';
import { useTranslation } from 'react-i18next';

const App = () => {
  const { t } = useTranslation();
  return (
    <div className="app">
      {t('general.forma')}
      <hr />
      {t('general.welcome')}
    </div>
  );
};

export default App;
