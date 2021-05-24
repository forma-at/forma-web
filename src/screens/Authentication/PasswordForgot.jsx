import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { UserOutlined } from '@ant-design/icons';
import { Alert } from 'antd';
import { Formik } from 'formik';
import * as yup from 'yup';
import { userApi } from '../../api';
import { Form, Input, Button } from '../../components';
import classes from '../../components/AuthBlock.module.scss';
import AuthBlock from '../../components/AuthBlock';

const PasswordForgot = () => {
  const { t } = useTranslation();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const initialValues = { email: '' };

  const validationSchema = yup.object({
    email: yup.string().email(t('auth.error.invalidEmail')).required(t('auth.required.email')),
  });

  const onSubmit = async ({ email }) => {
    try {
      await userApi.forgotPassword(email);
      if (error) setError(null);
      setSuccess(t('auth.success.resetLinkSent'));
    } catch (err) {
      if (success) setSuccess(null);
      setError(t('general.error.unexpected'));
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div>
          <p className={classes.primaryText}>{t('auth.forgotPassword')}</p>
        </div>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form name="forgotPassword">
              {error && (
                <Alert message={error} type="error" showIcon style={{ marginBottom: 20 }} />
              )}
              {success && (
                <Alert message={success} type="success" showIcon style={{ marginBottom: 20 }} />
              )}
              <Input
                name="email"
                placeholder={t('auth.field.email')}
                autoComplete="email"
                prefix={<UserOutlined className="site-form-item-icon" />}
              />
              <p className={classes.alertSecondary}>{t('auth.forgotPasswordInfo')}</p>
              <Button
                title={t('auth.forgotPassword')}
                disabled={isSubmitting}
              />
            </Form>
          )}
        </Formik>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('general.back')}</Link>
    </AuthBlock>
  );
};

export default PasswordForgot;
