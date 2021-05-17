import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthButton from '../../components/AuthButton';
import { Input, Space } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import classes from '../../components/AuthBlock.module.scss'

const PasswordReset = () => {
  const { t } = useTranslation();
  return (
    <AuthBlock>
       <div className={classes.authElementsBlock}>
              <p className={classes.primaryText}>{t("auth.resetPassword")}</p>
              <p className={classes.alertSecondary}>{t("auth.resetINFO")}</p>
              <div className={classes.twoInputs}>
                <Input.Password className={classes.passwordInput} placeholder={t("auth.newPassword")} />
                <Input.Password className={classes.passwordInput} placeholder={t("auth.confPassword")} iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} />
              </div>
              <AuthButton>{t("auth.resetButton")}</AuthButton>
            </div>
    </AuthBlock>
  );
};

export default PasswordReset;
