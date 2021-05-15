import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../utils/i18n';
import classes from './AuthBlock.module.scss';
import flogo from '../assets/images/logomini.png';

const AuthBlock =() => {
const { t } = useTranslation();
return (
    <div className={classes.page}>
  <div className={classes.mainblockBlue}>
            <div className={classes.formaWelcome}>
                <img src={flogo} alt="Forma Logo" />
                <p className={classes.welcomeTxt}>{t("general.greetings")}</p>
                </div>
            <div className={classes.mainblockWhite}>
    </div>
  </div>
  </div>
);
};

export default AuthBlock;  