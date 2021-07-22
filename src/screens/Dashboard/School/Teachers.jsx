import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/School.module.scss';

const Teachers = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.teachers}>
      <h1>{t('dashboard.pages.teachers')}</h1>
    </div>
  );
};

export default Teachers;
