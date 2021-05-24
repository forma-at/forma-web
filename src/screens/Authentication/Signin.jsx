import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Alert } from 'antd';
import { Formik } from 'formik';
import * as yup from 'yup';
import { userApi } from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Checkbox, Button } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const Signin = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);

  const initialValues = { email: '', password: '', rememberMe: true };

  const validationSchema = yup.object({
    email: yup.string().required(t('auth.required.email')),
    password: yup.string().required(t('auth.required.password')),
    rememberMe: yup.boolean(),
  });

  const onSubmit = async ({ email, password, rememberMe }) => {
    try {
      const response = await userApi.authenticate(email, password);
      const { userId, token } = response.data;
      dispatch(userActions.login({ userId, token, rememberMe }));
    } catch (err) {
      if (err?.response?.status === 400) {
        setError(t('auth.error.signinFailed'));
      } else {
        setError(t('general.error.unexpected'));
      }
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div>
          <p className={classes.primaryText}>{t('auth.signin')}</p>
        </div>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form name="signin">
              {error && (
                <Alert message={error} type="error" showIcon style={{ marginBottom: 20 }} />
              )}
              <Input
                name="email"
                placeholder={t('auth.field.email')}
                autoComplete="email"
                prefix={<UserOutlined className="site-form-item-icon" />}
              />
              <Input
                name="password"
                type="password"
                placeholder={t('auth.field.password')}
                autoComplete="current-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
              <Checkbox
                name="rememberMe"
                title={t('auth.field.rememberMe')}
                className={classes.secondaryTextAuth}
              />
              <Button
                title={t('auth.signin')}
                disabled={isSubmitting}
              />
              <Link to="/password/forgot" className={classes.secondaryTextAuthButton}>
                {t('auth.forgotPassword')}
              </Link>
            </Form>
          )}
        </Formik>
      </div>
      <Link to="/signup" className={classes.secondaryTextAuthButton}>{t('auth.createAccount')}</Link>
    </AuthBlock>
  );
};

export default Signin;
