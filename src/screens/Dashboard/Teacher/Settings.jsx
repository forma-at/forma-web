import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/Teacher.module.scss';

const Settings = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.settings}>
      <h1>{t('dashboard.pages.settings')}</h1>
    </div>
  );
};

export default Settings;
