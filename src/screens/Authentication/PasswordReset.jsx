import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { LockOutlined } from '@ant-design/icons';
import { Alert } from 'antd';
import * as yup from 'yup';
import queryString from 'query-string';
import { userApi } from '../../api';
import { Form, Input, Button } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const PasswordReset = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const initialValues = { password: '', confirm: '' };

  const validationSchema = yup.object({
    password: yup.string().required(t('auth.required.password')),
    confirm: yup.string().test('passwords-match', t('auth.error.passwordMismatch'), (value, context) => (
      value === context.parent.password
    )),
  });

  const onSubmit = async ({ password }) => {
    try {
      const { userId, code } = queryString.parse(location.search);
      if (!userId || !code) return setError(t('auth.error.resetCodeInvalid'));
      await userApi.resetPassword(userId, code, password);
      if (error) setError(null);
      setSuccess(t('auth.success.resetPassword'));
    } catch (err) {
      if (success) setSuccess(null);
      if (err?.response?.status === 404) {
        setError(t('auth.error.resetCodeInvalid'));
      } else if (err?.response?.status === 400) {
        setError(t('auth.error.passwordWeak'));
      } else {
        setError(t('general.error.unexpected'));
      }
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <h1 className={classes.primaryText}>{t('auth.resetPassword')}</h1>
        <p className={classes.alertSecondary}>{t('auth.resetPasswordInfo')}</p>
        <Form name="resetPwd" initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {error && (
            <Alert message={error} type="error" showIcon style={{ marginBottom: 20 }} />
          )}
          {success && (
            <Alert message={success} type="success" showIcon style={{ marginBottom: 20 }} />
          )}
          <Input
            name="password"
            type="password"
            placeholder={t('auth.field.newPassword')}
            autoComplete="new-password"
            prefix={<LockOutlined className="site-form-item-icon" />}
          />
          <Input
            name="confirm"
            type="password"
            placeholder={t('auth.field.confirmPassword')}
            autoComplete="new-password"
            prefix={<LockOutlined className="site-form-item-icon" />}
          />
          <Button title={t('auth.resetPassword')} />
        </Form>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('general.back')}</Link>
    </AuthBlock>
  );
};

export default PasswordReset;
