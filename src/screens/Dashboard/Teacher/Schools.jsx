import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/Teacher.module.scss';

const Schools = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.schools}>
      <h1>{t('dashboard.pages.schools')}</h1>
    </div>
  );
};

export default Schools;
