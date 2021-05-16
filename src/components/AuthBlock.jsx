import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../utils/i18n';
import classes from './AuthBlock.module.scss';
import flogo from '../assets/images/logomini.png';
import { Button } from 'antd';
import { Input, Space } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';





const AuthBlock = () => {
    const { t } = useTranslation();
    return (
      <div className={classes.page}>
        <div className={classes.mainblockBlue}>
          <div className={classes.formaWelcome}>
            <img src={flogo} alt="Forma Logo" />
            <p className={classes.welcomeTxt}>{t("general.greetings")}</p>
          </div>
          <div className={classes.mainblockWhite}>
            <div className={classes.resetElementsBlock}>
              <p className={classes.resetText}>{t("auth.resetPassword")}</p>
              <Space direction="vertical">
                <Input.Password placeholder={t("auth.newPassword")} />
                <Input.Password placeholder={t("auth.confPassword")} iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} />
              </Space>
              <Button className={classes.Button} type="primary" shape="round" size="large">
                {t("auth.resetButton")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default AuthBlock;  