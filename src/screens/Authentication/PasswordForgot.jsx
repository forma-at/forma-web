import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../components/AuthBlock.module.scss'
import AuthBlock from '../../components/AuthBlock';
import AuthButton from '../../components/AuthButton';
import { Input } from 'antd';
import { Link } from 'react-router-dom';

const PasswordForgot = () => {
  const { t } = useTranslation();
  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <p className={classes.primaryText}>{t("auth.forgotPassword")}</p>
        <Input classname={classes.emailInput} placeholder={t("auth.usernameMsg")}/>
        <div>
          <p className={classes.alertSecondary}>{t("auth.forgotINFO")}</p>
        </div>
        <div className={classes.authElementsBlock}>
          <AuthButton>{t("auth.getLink")}</AuthButton>
          <Link className={classes.secondaryTextAuth} to="/signin"> {t("auth.goBack")} </Link>
        </div>
      </div>
    </AuthBlock>
  );
};

export default PasswordForgot;
