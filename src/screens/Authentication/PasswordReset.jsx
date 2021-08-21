import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { LockOutlined } from '@ant-design/icons';
import * as yup from 'yup';
import queryString from 'query-string';
import api from '../../api';
import { Form, Input, Button, Alert } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../scss/AuthBlock.module.scss';

const PasswordReset = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [alert, setAlert] = useState({});

  const passwordResetInitialValues = { password: '', confirm: '' };

  const passwordResetValidationSchema = yup.object({
    newPassword: yup.string().required(t('form.password.required')),
    confirmPassword: yup.string().test('passwords-match', t('form.confirmPassword.mismatch'), (value, context) => (
      value === context.parent.password
    )),
  });

  const passwordResetOnSubmit = async ({ newPassword }) => {
    try {
      const { userId, code } = queryString.parse(location.search);
      if (!userId || !code) return setAlert({ error: t('auth.error.resetCodeInvalid') });
      await api.resetPassword(userId, code, newPassword);
      setAlert({ success: t('auth.success.resetPassword') });
    } catch (err) {
      if (err?.response?.status === 404) {
        setAlert({ error: t('auth.error.resetCodeInvalid') });
      } else if (err?.response?.status === 400) {
        setAlert({ error: t('form.newPassword.tooWeak') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <h1 className={classes.primaryText}>{t('auth.resetPassword')}</h1>
        <p className={classes.alertSecondary}>{t('auth.resetPasswordInfo')}</p>
        <Form
          name="passwordReset"
          initialValues={passwordResetInitialValues}
          validationSchema={passwordResetValidationSchema}
          onSubmit={passwordResetOnSubmit}
        >
          <Alert error={alert.error} success={alert.success} showIcon />
          <Input
            name="newPassword"
            type="password"
            placeholder={t('form.newPassword.field')}
            autoComplete="new-password"
            prefix={<LockOutlined className="site-form-item-icon" />}
          />
          <Input
            name="confirmPassword"
            type="password"
            placeholder={t('form.confirmPassword.field')}
            autoComplete="new-password"
            prefix={<LockOutlined className="site-form-item-icon" />}
          />
          <Button type="primary" title={t('auth.resetPassword')} />
        </Form>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('general.back')}</Link>
    </AuthBlock>
  );
};

export default PasswordReset;
