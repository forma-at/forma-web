import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import api from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Button, Radio, Alert } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import { isName } from '../../utils/helpers';
import classes from '../../scss/AuthBlock.module.scss';

const Signup = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [alert, setAlert] = useState({});

  const signupInitialValues = {
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirm: '',
    type: 'teacher',
  };

  const signupValidationSchema = yup.object({
    email: yup.string().email(t('form.email.invalid')).required(t('form.email.required')),
    firstName: yup.string().test('is-name', t('form.firstName.invalid'), isName).required(t('form.firstName.required')),
    lastName: yup.string().test('is-name', t('form.lastName.invalid'), isName).required(t('form.lastName.required')),
    newPassword: yup.string().required(t('form.newPassword.required')),
    confirmPassword: yup.string().test('passwords-match', t('form.confirmPassword.mismatch'), (value, context) => (
      value === context.parent.newPassword
    )),
    type: yup.string().required(t('form.type.required')),
  });

  const signupOnSubmit = async ({ email, firstName, lastName, newPassword, type }, actions) => {
    try {
      const response = await api.createUser(type, email, firstName, lastName, newPassword, i18n.language);
      const { token } = response.data;
      dispatch(userActions.login({ token, rememberMe: true }));
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('email' in details) actions.setFieldError('email', t('form.email.inUse'));
        if ('password' in details) actions.setFieldError('newPassword', t('form.newPassword.tooWeak'));
        setAlert({ error: t('auth.error.signupFailed') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <h1 className={classes.primaryText}>{t('auth.signup')}</h1>
        <Form
          name="signup"
          initialValues={signupInitialValues}
          validationSchema={signupValidationSchema}
          onSubmit={signupOnSubmit}
        >
          <Alert error={alert.error} showIcon />
          <Input
            name="email"
            placeholder={t('form.email.field')}
            autoComplete="email"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <Input
            name="firstName"
            placeholder={t('form.firstName.field')}
            autoComplete="given-name"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
          <Input
            name="lastName"
            placeholder={t('form.lastName.field')}
            autoComplete="family-name"
            prefix={<UserOutlined className="site-form-item-icon" />}
          />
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
          <Radio
            name="type"
            options={[
              { label: t('general.teacher'), value: 'teacher' },
              { label: t('general.school'), value: 'school' },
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
