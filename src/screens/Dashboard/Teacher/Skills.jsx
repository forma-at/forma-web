import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/Teacher.module.scss';

const Skills = () => {
  const { t } = useTranslation();

  return (
    <div className={classes.skills}>
      <h1>{t('dashboard.pages.skills')}</h1>
    </div>
  );
};

export default Skills;
