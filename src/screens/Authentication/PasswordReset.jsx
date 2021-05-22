import React from 'react';
import { useTranslation } from 'react-i18next';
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
        <p className={classes.alertSecondary}>{t('auth.resetINFO')}</p>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form>
              <Input
                name="password"
                type="password"
                placeholder={t('auth.newPassword')}
                autoComplete="new-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
              <Input
                name="confirm"
                type="password"
                placeholder={t('auth.confPassword')}
                autoComplete="new-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
              <Button
                title={t('auth.resetButton')}
                disabled={isSubmitting}
              />
            </Form>
          )}
        </Formik>
      </div>
    </AuthBlock>
  );
};

export default PasswordReset;
