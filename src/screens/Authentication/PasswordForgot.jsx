import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { UserOutlined } from '@ant-design/icons';
import * as yup from 'yup';
import api from '../../api';
import { Form, Input, Button, Alert } from '../../components';
import classes from '../../scss/AuthBlock.module.scss';
import AuthBlock from '../../components/AuthBlock';

const PasswordForgot = () => {
  const { t } = useTranslation();
  const [alert, setAlert] = useState({});

  const passwordForgotInitialValues = { email: '' };

  const passwordForgotValidationSchema = yup.object({
    email: yup.string().email(t('form.email.invalid')).required(t('form.email.required')),
  });

  const passwordForgotOnSubmit = async ({ email }) => {
    try {
      await api.forgotPassword(email);
      setAlert({ success: t('auth.success.forgotPassword') });
    } catch (err) {
      setAlert({ error: t('general.error.unexpected') });
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <h1 className={classes.primaryText}>{t('auth.forgotPassword')}</h1>
        <Form
          name="passwordForgot"
          initialValues={passwordForgotInitialValues}
          validationSchema={passwordForgotValidationSchema}
          onSubmit={passwordForgotOnSubmit}
        >
          <Alert error={alert.error} success={alert.success} showIcon />
          <Input
            name="email"
            placeholder={t('form.email.field')}
            autoComplete="email"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <p className={classes.alertSecondary}>{t('auth.forgotPasswordInfo')}</p>
          <Button type="primary" title={t('auth.forgotPassword')} />
        </Form>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('general.back')}</Link>
    </AuthBlock>
  );
};

export default PasswordForgot;
