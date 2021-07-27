import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/Teacher.module.scss';

const Schedule = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.schedule}>
      <h1>{t('dashboard.pages.schedule')}</h1>
    </div>
  );
};

export default Schedule;
