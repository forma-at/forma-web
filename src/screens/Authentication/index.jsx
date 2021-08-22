import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSelector, Logo } from '../../components';
import Signin from './Signin';
import Signup from './Signup';
import PasswordForgot from './PasswordForgot';
import PasswordReset from './PasswordReset';
import styles from '../../scss/Authentication.module.scss';

const Authentication = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.authPage}>
      <div className={styles.authContainer}>
        <div className={styles.authSidebar}>
          <LanguageSelector className={styles.languageSelector} />
          <Logo large />
          <p className={styles.welcomeText}>{t('auth.greetings')}</p>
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
