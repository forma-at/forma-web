import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import flogo from '../../assets/images/logomini.png';
import { LanguageSelector } from '../../components';
import Signin from './Signin';
import Signup from './Signup';
import PasswordForgot from './PasswordForgot';
import PasswordReset from './PasswordReset';
import styles from '../../scss/AuthBlock.module.scss';

const Authentication = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.page}>
      <div className={styles.mainblockBlue}>
        <div className={styles.formaWelcome}>
          <LanguageSelector className={styles.langDropMargin} />
          <img className={styles.flogo} src={flogo} alt={t('general.logo')} />
          <p className={styles.welcomeTxt}>{t('auth.greetings')}</p>
        </div>
        <BrowserRouter>
          <Switch>
            <Route exact path="/signin" component={Signin} />
            <Route exact path="/signup" component={Signup} />
            <Route exact path="/password/forgot" component={PasswordForgot} />
            <Route exact path="/password/reset" component={PasswordReset} />
            <Route path="*" render={() => <Redirect to="/signin" />} />
          </Switch>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default Authentication;
