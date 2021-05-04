import React from 'react';
import { useTranslation } from 'react-i18next';

const PasswordForgot = () => {
  const { t } = useTranslation();
  return (
    <div>{t('auth.forgotPassword')}</div>
  );
};

export default PasswordForgot;
