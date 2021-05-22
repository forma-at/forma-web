import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from 'yup';
import { LockOutlined } from '@ant-design/icons';
import { Form, Input, Button } from '../../components';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const PasswordReset = () => {
  const { t } = useTranslation();

  const initialValues = { password: '', confirm: '' };

  const validationSchema = yup.object({
    password: yup.string().required(t('auth.required.password')),
    confirm: yup.string().test('passwords-match', t('auth.error.passwordMismatch'), (value, context) => (
      value === context.parent.password
    )),
  });

  const onSubmit = ({ password, confirm }) => {
    console.log(password, confirm);
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <p className={classes.primaryText}>{t('auth.resetPassword')}</p>
        <p className={classes.alertSecondary}>{t('auth.resetPasswordInfo')}</p>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form name="resetPassword">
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
              <Button
                title={t('auth.resetPassword')}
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

export default PasswordReset;
