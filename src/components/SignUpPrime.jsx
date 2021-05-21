import React from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Input, Switch } from 'antd';
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import AuthButton from './AuthButton';
import classes from './AuthBlock.module.scss';

const SignUpPrime = () => {
  const { t } = useTranslation();
  const { Option } = Select;

  return (
    <div className={classes.authElementsBlock}>
      <div className={classes.primaryWithSecondary}>
        <p className={classes.primaryText}> {t('auth.school')} + " " + {t('auth.signup')} </p>{' '}
      </div>
      <Input.Group compact>
        <Input style={{ width: '20%' }} placeholder="ZIP" />
        <Input style={{ width: '30%' }} placeholder="ADDRESS" />
      </Input.Group>
      <Select placeholder="CITY">
        <Option value="ESPOO">Zhejiang</Option>
        <Option value="HELSINKI">Jiangsu</Option>
      </Select>
      <Input style={{ width: '50%' }} defaultValue="PHONENUMBER" />
    </div>
  );
};

export default SignUpPrime;
