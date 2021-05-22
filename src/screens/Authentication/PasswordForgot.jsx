import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from 'yup';
import { UserOutlined } from '@ant-design/icons';
import { Form, Input, Button } from '../../components';
import classes from '../../components/AuthBlock.module.scss';
import AuthBlock from '../../components/AuthBlock';

const PasswordForgot = () => {
  const { t } = useTranslation();

  const initialValues = { email: '' };

  const validationSchema = yup.object({
    email: yup.string().required(t('auth.required.email')),
  });

  const onSubmit = ({ email }) => {
    console.log(email);
  };

  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div>
          <p className={classes.primaryText}>{t('auth.forgotPassword')}</p>
        </div>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form name="forgotPassword">
              <Input
                name="email"
                placeholder={t('auth.email')}
                prefix={<UserOutlined className="site-form-item-icon" />}
              />
              <p className={classes.alertSecondary}>{t('auth.forgotINFO')}</p>
              <Button
                title={t('auth.getLink')}
                disabled={isSubmitting}
              />
            </Form>
          )}
        </Formik>
      </div>
      <Link to="/signin" className={classes.secondaryTextAuthButton}>{t('auth.goBack')}</Link>
    </AuthBlock>
  );
};

export default PasswordForgot;
