import React from 'react';
import { useTranslation } from 'react-i18next';
import FormaLoading from '../../components/FormaLoading';

const Signup = () => {
  const { t } = useTranslation();
  return (
    <div>{t("auth.signup")}</div>
  );
};

export default Signup;
