import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import { Link } from 'react-router-dom';
import classes from '../../components/AuthBlock.module.scss';
import AuthBlock from '../../components/AuthBlock';
import AuthButton from '../../components/AuthButton';

const PasswordForgot = () => {
  const { t } = useTranslation();
  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <p className={classes.primaryText}>{t('auth.forgotPassword')}</p>
        <Input classname={classes.emailInput} placeholder={t('auth.usernameMsg')} />
        <div>
          <p className={classes.alertSecondary}>{t('auth.forgotINFO')}</p>
          <AuthButton>{t('auth.getLink')}</AuthButton>
        </div>
        <div className={classes.marginedButton}>
          <Link className={classes.secondaryTextAuthButton} to="/signin">
            {t('auth.goBack')}
          </Link>
        </div>
      </div>
    </AuthBlock>
  );
};

export default PasswordForgot;
