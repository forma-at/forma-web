import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { LockOutlined } from '@ant-design/icons';
import { useDispatch, userActions, useSelector } from '../../../store';
import { Alert, Button, Form, Input } from '../../../components';
import api from '../../../api';
import styles from '../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const UpdatePasswordForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [alert, setAlert] = useState({});

  const updatePasswordInitialValues = {
    newPassword: '',
    confirmPassword: '',
    currentPassword: '',
  };

  const updatePasswordValidationSchema = yup.object({
    newPassword: yup.string().required(t('form.newPassword.required')),
    confirmPassword: yup.string().test('passwords-match', t('form.confirmPassword.mismatch'), (value, context) => (
      value === context.parent.newPassword
    )),
    currentPassword: yup.string().required(t('form.currentPassword.required')),
  });

  const updatePasswordOnSubmit = async ({ newPassword, confirmPassword, currentPassword }, actions) => {
    try {
      const response = await api.updateUserProfile(user.id, currentPassword, { password: newPassword });
      dispatch(userActions.update({ user: response.data.user }));
      actions.setFieldValue('currentPassword', '');
      actions.setFieldTouched('currentPassword', false);
      setAlert({ success: t('settings.success.updatePassword') });
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('password' in details) actions.setFieldError('newPassword', t('form.newPassword.tooWeak'));
        if ('currentPassword' in details) actions.setFieldError('currentPassword', t('form.currentPassword.incorrect'));
        setAlert({ error: t('settings.error.updatePassword') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <Form
      name="updatePassword"
      initialValues={updatePasswordInitialValues}
      validationSchema={updatePasswordValidationSchema}
      onSubmit={updatePasswordOnSubmit}
      className={styles.inputForm}
    >
      <h3>{t('settings.updatePassword')}</h3>
      <Alert error={alert.error} success={alert.success} showIcon />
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
      <Input
        name="currentPassword"
        type="password"
        placeholder={t('form.currentPassword.field')}
        autoComplete="current-password"
        prefix={<LockOutlined className="site-form-item-icon" />}
      />
      <Button type="primary" title={t('settings.updatePassword')} />
    </Form>
  );
};

export default UpdatePasswordForm;
