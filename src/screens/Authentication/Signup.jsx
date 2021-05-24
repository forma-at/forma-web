import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Alert } from 'antd';
import { Formik } from 'formik';
import * as yup from 'yup';
import { userApi } from '../../api';
import { useDispatch, userActions } from '../../store';
import { Form, Input, Button, Radio } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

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
    firstName: yup.string().required(t('auth.required.firstName')),
    lastName: yup.string().required(t('auth.required.lastName')),
    password: yup.string().required(t('auth.required.password')),
    confirm: yup.string().test('passwords-match', t('auth.error.passwordMismatch'), (value, context) => (
      value === context.parent.password
    )),
    type: yup.string().required(t('auth.required.type')),
  });

  const onSubmit = async ({ email, firstName, lastName, password, type }, actions) => {
    try {
      const response = await userApi.createUser(type, email, firstName, lastName, password, i18n.language);
      const { userId, token } = response.data;
      dispatch(userActions.login({ userId, token, rememberMe: true }));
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
        <div>
          <p className={classes.primaryText}>{t('auth.signup')}</p>
        </div>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form name="signup">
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
              <Button
                title={t('auth.signup')}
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

export default Signup;
