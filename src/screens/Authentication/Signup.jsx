import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import api from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Button, Radio, Alert } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../scss/AuthBlock.module.scss';

const Signup = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);

  const initialValues = {
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirm: '',
    type: 'teacher',
  };

  const validationSchema = yup.object({
    email: yup.string().email(t('auth.error.invalidEmail')).required(t('auth.required.email')),
    firstName: yup.string().matches(/^[a-zA-Z\.\-']+$/gi, t('auth.error.name')).required(t('auth.required.firstName')),
    lastName: yup.string().matches(/^[a-zA-Z\.\-']+$/gi, t('auth.error.name')).required(t('auth.required.lastName')),
    password: yup.string().required(t('auth.required.password')),
    confirm: yup.string().test('passwords-match', t('auth.error.passwordMismatch'), (value, context) => (
      value === context.parent.password
    )),
    type: yup.string().required(t('auth.required.type')),
  });

  const onSubmit = async ({ email, firstName, lastName, password, type }, actions) => {
    try {
      const response = await api.createUser(type, email, firstName, lastName, password, i18n.language);
      const { token } = response.data;
      dispatch(userActions.login({ token, rememberMe: true }));
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('email' in details) actions.setFieldError('email', t('auth.error.emailInUse'));
        if ('password' in details) actions.setFieldError('password', t('auth.error.passwordWeak'));
        setError(t('auth.error.signupFailed'));
      } else {
        setError(t('general.error.unexpected'));
      }
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <h1 className={classes.primaryText}>{t('auth.signup')}</h1>
        <Form name="signup" initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          <Alert shown={!!error} message={error} type="error" showIcon />
          <Input
            name="email"
            placeholder={t('auth.field.email')}
            autoComplete="email"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <Input
            name="firstName"
            placeholder={t('auth.field.firstName')}
            autoComplete="given-name"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <Input
            name="lastName"
            placeholder={t('auth.field.lastName')}
            autoComplete="family-name"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <Input
            name="password"
            type="password"
            placeholder={t('auth.field.password')}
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
          <Radio
            name="type"
            options={[
              { label: t('auth.field.teacher'), value: 'teacher' },
              { label: t('auth.field.school'), value: 'school' },
            ]}
          />
          <Button type="primary" title={t('auth.signup')} />
        </Form>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('general.back')}</Link>
    </AuthBlock>
  );
};

export default Signup;
