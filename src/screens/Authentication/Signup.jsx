import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import api from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Button, Radio, Alert } from '../../components';
import { isName, isPhone } from '../../utils/helpers';
import styles from '../../scss/AuthBlock.module.scss';

const Signup = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [alert, setAlert] = useState({});

  const signupInitialValues = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    type: 'teacher',
  };

  const signupValidationSchema = yup.object({
    firstName: yup.string().test('is-name', t('form.firstName.invalid'), isName).required(t('form.firstName.required')),
    lastName: yup.string().test('is-name', t('form.lastName.invalid'), isName).required(t('form.lastName.required')),
    email: yup.string().email(t('form.email.invalid')).required(t('form.email.required')),
    phone: yup.string().test('is-phone', t('form.phone.invalid'), isPhone),
    newPassword: yup.string().required(t('form.newPassword.required')),
    confirmPassword: yup.string().test('passwords-match', t('form.confirmPassword.mismatch'), (value, context) => (
      value === context.parent.newPassword
    )),
    type: yup.string().required(t('form.type.required')),
  });

  const signupOnSubmit = async ({ firstName, lastName, email, phone, newPassword, type }, actions) => {
    try {
      const response = await api.createUser(type, firstName, lastName, email, phone, newPassword, i18n.language);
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
    <div className={styles.authElementsBlock}>
      <h1 className={styles.primaryText}>{t('auth.signup')}</h1>
      <Form
        name="signup"
        initialValues={signupInitialValues}
        validationSchema={signupValidationSchema}
        onSubmit={signupOnSubmit}
      >
        <Alert error={alert.error} showIcon />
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
          name="email"
          placeholder={t('form.email.field')}
          autoComplete="email"
          prefix={<UserOutlined className="site-form-item-icon" />}
        />
        <Input
          name="phone"
          placeholder={t('form.phone.field')}
          autoComplete="tel"
          prefix={<PhoneOutlined className="site-form-item-icon" />}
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
            { label: t('auth.schoolType'), value: 'school' },
            { label: t('auth.teacherType'), value: 'teacher' },
          ]}
        />
        <Button type="primary" title={t('auth.signup')} />
      </Form>
      <Link to="/signin" className={styles.secondaryTextAuthButton}>{t('auth.back')}</Link>
    </div>
  );
};

export default Signup;
