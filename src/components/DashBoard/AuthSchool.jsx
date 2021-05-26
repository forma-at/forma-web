import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import classes from './AuthSchool.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';
import SignUpPrime from '../SignUpPrime';

const AuthSchool = () => {
  const { t } = useTranslation();
  return (
    <div className={classes.page}>
      <div className={classes.whiteBlock}>
        <DropDown />
        <img className={classes.flogo} src={flogo} alt="Forma Logo" />
        <SignUpPrime />
      </div>
    </div>
  );
};

export default AuthSchool;
