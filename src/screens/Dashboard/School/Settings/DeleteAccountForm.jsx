import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { LockOutlined } from '@ant-design/icons';
import { useDispatch, useSelector, userActions, schoolActions, teacherActions } from '../../../../store';
import { Alert, Button, Form, Input } from '../../../../components';
import api from '../../../../api';
import { UserType } from '../../../../types/User';
import styles from '../../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const DeleteAccountForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [alert, setAlert] = useState({});

  const deleteAccountInitialValues = {
    currentPassword: '',
  };

  const deleteAccountValidationSchema = yup.object({
    currentPassword: yup.string().required(t('form.currentPassword.required')),
  });

  const deleteAccountOnSubmit = async ({ currentPassword }, actions) => {
    try {
      await api.deleteUser(user.id, currentPassword);
      if (user.type === UserType.school) dispatch(schoolActions.reset());
      if (user.type === UserType.teacher) dispatch(teacherActions.reset());
      dispatch(userActions.reset());
    } catch (err) {
      if (err?.response?.status === 400) {
        actions.setFieldError('currentPassword', t('form.currentPassword.incorrect'));
        setAlert({ error: t('settings.error.deleteAccount') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <Form
      name="deleteAccount"
      initialValues={deleteAccountInitialValues}
      validationSchema={deleteAccountValidationSchema}
      onSubmit={deleteAccountOnSubmit}
      className={styles.inputForm}
    >
      <h3>{t('settings.deleteAccount')}</h3>
      <Alert error={alert.error} success={alert.success} showIcon />
      <Input
        name="currentPassword"
        type="password"
        placeholder={t('form.currentPassword.field')}
        autoComplete="current-password"
        prefix={<LockOutlined className="site-form-item-icon" />}
      />
      <Button type="danger" title={t('settings.deleteAccount')} />
    </Form>
  );
};

export default DeleteAccountForm;
