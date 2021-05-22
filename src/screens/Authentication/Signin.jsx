import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Form, Input, Checkbox, Button } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const Signin = () => {
  const { t } = useTranslation();

  const initialValues = { email: '', password: '', rememberMe: true };

  const validationSchema = yup.object({
    email: yup.string().required(t('auth.required.email')),
    password: yup.string().required(t('auth.required.password')),
    rememberMe: yup.boolean(),
  });

  const onSubmit = async ({ email, password, rememberMe }) => {
    console.log(email, password, rememberMe);
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div>
          <p className={classes.primaryText}>{t('auth.signin')}</p>
        </div>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ values, errors, isSubmitting }) => (
            <Form name="signin">
              <Input
                name="email"
                placeholder={t('auth.email')}
                autoComplete="email"
                prefix={<UserOutlined className="site-form-item-icon" />}
              />
              <Input
                name="password"
                type="password"
                placeholder={t('auth.password')}
                autoComplete="current-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
              <Checkbox
                name="rememberMe"
                title={t('auth.rememberMe')}
                className={classes.secondaryTextAuth}
              />
              <Button
                title={t('auth.login')}
                disabled={!values.email || !values.password || isSubmitting || errors.email || errors.password}
              />
              <Link to="/password/forgot" className={classes.secondaryTextAuthButton}>
                {t('auth.forgotPassword')}
              </Link>
            </Form>
          )}
        </Formik>
      </div>
      <Link to="/signup" className={classes.secondaryTextAuthButton}>{t('auth.signupSwitch')}</Link>
    </AuthBlock>
  );
};

export default Signin;
