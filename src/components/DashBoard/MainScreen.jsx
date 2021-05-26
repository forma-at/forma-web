import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from './MainScreen.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';

const MainScreen = ({ children }) => {
  //const { t } = useTranslation();
  return (
    <div className={classes.page}>{children}</div>
  );
};

export default MainScreen;
