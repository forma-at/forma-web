import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/Teacher.module.scss';

const Setup = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.setup}>
      <h1>{t('dashboard.pages.setup')}</h1>
    </div>
  );
};

export default Setup;
