import React from 'react';
import { useTranslation } from 'react-i18next';

const PasswordReset = () => {
  const { t } = useTranslation();
  return (
    <div>{t('auth.resetPassword')}</div>
  );
};

export default PasswordReset;
