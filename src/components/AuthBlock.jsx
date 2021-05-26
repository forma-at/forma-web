import React from 'react';
import { useTranslation } from 'react-i18next';
import classnames from 'classnames';
import classes from './AuthBlock.module.scss';
import flogo from '../assets/images/logomini.png';
import DropDown from './DropDown';

const AuthBlock = ({ children }) => {
  const { t } = useTranslation();
  return (
    <div className={classes.page}>
      <div className={classes.mainblockBlue}>
        <div className={classes.formaWelcome}>
          <DropDown className={classes.langDropMargin} />
          <img className={classes.flogo} src={flogo} alt="Forma Logo" />
          <p className={classes.welcomeTxt}>{t('general.greetings')}</p>
        </div>
        <div className={classes.mainblockWhite}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthBlock;
