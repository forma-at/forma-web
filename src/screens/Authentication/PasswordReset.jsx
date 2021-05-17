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
       <div className={classes.resetElementsBlock}>
              <p className={classes.primaryText}>{t("auth.resetPassword")}</p>
              <Space direction="vertical">
                <Input.Password placeholder={t("auth.newPassword")} />
                <Input.Password placeholder={t("auth.confPassword")} iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} />
              </Space>
              <AuthButton>{t("auth.resetButton")}</AuthButton>
            </div>
    </AuthBlock>
  );
};

export default PasswordReset;
