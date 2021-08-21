import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import api from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Checkbox, Button, Alert } from '../../components';
import styles from '../../scss/AuthBlock.module.scss';

const Signin = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [alert, setAlert] = useState({});

  const signinInitialValues = { email: '', password: '', rememberMe: true };

  const signinValidationSchema = yup.object({
    email: yup.string().required(t('form.email.required')),
    password: yup.string().required(t('form.password.required')),
    rememberMe: yup.boolean(),
  });

  const signinOnSubmit = async ({ email, password, rememberMe }) => {
    try {
      const response = await api.authenticate(email, password);
      const { token } = response.data;
      dispatch(userActions.login({ token, rememberMe }));
    } catch (err) {
      if (err?.response?.status === 400) {
        setAlert({ error: t('auth.error.signinFailed') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <div className={styles.authElementsBlock}>
      <h1 className={styles.primaryText}>{t('auth.signin')}</h1>
      <Form
        name="signin"
        initialValues={signinInitialValues}
        validationSchema={signinValidationSchema}
        onSubmit={signinOnSubmit}
      >
        <Alert error={alert.error} showIcon />
        <Input
          name="email"
          placeholder={t('form.email.field')}
          autoComplete="email"
          prefix={<UserOutlined className="site-form-item-icon" />}
        />
        <Input
          name="password"
          type="password"
          placeholder={t('form.password.field')}
          autoComplete="current-password"
          prefix={<LockOutlined className="site-form-item-icon" />}
        />
        <Checkbox
          name="rememberMe"
          title={t('auth.rememberMe')}
          className={styles.secondaryTextAuth}
        />
        <Button type="primary" title={t('auth.signin')} />
        <Link to="/password/forgot" className={styles.secondaryTextAuthButton}>
          {t('auth.forgotPassword')}
        </Link>
      </Form>
      <Link to="/signup" className={styles.secondaryTextAuthButton}>{t('auth.createAccount')}</Link>
    </div>
  );
};

export default Signin;
