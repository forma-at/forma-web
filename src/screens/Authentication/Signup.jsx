import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Form, Input, Button, Radio } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const Signup = () => {
  const { t } = useTranslation();

  const initialValues = {
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirm: '',
    type: 'teacher',
  };

  const validationSchema = yup.object({
    email: yup.string().required(t('auth.required.email')),
    firstName: yup.string().required(t('auth.required.firstName')),
    lastName: yup.string().required(t('auth.required.lastName')),
    password: yup.string().required(t('auth.required.password')),
    confirm: yup.string().test('passwords-match', t('auth.error.passwordMismatch'), (value, context) => (
      value === context.parent.password
    )),
    type: yup.string().required(t('auth.required.type')),
  });

  const onSubmit = ({ email, firstName, lastName, password, confirm, type }) => {
    console.log(email, firstName, lastName, password, confirm, type);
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
