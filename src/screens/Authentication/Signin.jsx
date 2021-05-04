import React from 'react';
import { useTranslation } from 'react-i18next';

const Signin = () => {
  const { t } = useTranslation();
  return (
    <div>{t('auth.signin')}</div>
  );
};

export default Signin;
