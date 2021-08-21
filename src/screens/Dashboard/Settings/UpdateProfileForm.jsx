import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { LockOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useDispatch, userActions, useSelector } from '../../../store';
import { Alert, Button, Form, Input } from '../../../components';
import api from '../../../api';
import { isName, isPhone } from '../../../utils/helpers';
import styles from '../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const UpdateProfileForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [alert, setAlert] = useState({});

  const updateProfileInitialValues = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone ?? '',
    currentPassword: '',
  };

  const updateProfileValidationSchema = yup.object({
    firstName: yup.string().test('is-name', t('form.firstName.invalid'), isName).required(t('form.firstName.required')),
    lastName: yup.string().test('is-name', t('form.lastName.invalid'), isName).required(t('form.lastName.required')),
    email: yup.string().email(t('form.email.invalid')).required(t('form.email.required')),
    phone: yup.string().test('is-phone', t('form.phone.invalid'), isPhone),
    currentPassword: yup.string().required(t('form.currentPassword.required')),
  });

  const updateProfileOnSubmit = async ({ firstName, lastName, email, phone, currentPassword }, actions) => {
    try {
      const update = { firstName, lastName, email, phone };
      const response = await api.updateUserProfile(user.id, currentPassword, update);
      dispatch(userActions.update({ user: response.data.user }));
      actions.setFieldValue('currentPassword', '');
      actions.setFieldTouched('currentPassword', false);
      setAlert({ success: t('settings.success.updateProfile') });
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('email' in details) actions.setFieldError('email', t('form.email.inUse'));
        if ('currentPassword' in details) actions.setFieldError('currentPassword', t('form.currentPassword.incorrect'));
        setAlert({ error: t('settings.error.updateProfile') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <Form
      name="updateProfile"
      initialValues={updateProfileInitialValues}
      validationSchema={updateProfileValidationSchema}
      onSubmit={updateProfileOnSubmit}
      className={styles.inputForm}
    >
      <h3>{t('settings.updateProfile')}</h3>
      <Alert error={alert.error} success={alert.success} showIcon />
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
        prefix={<MailOutlined className="site-form-item-icon" />}
      />
      <Input
        name="phone"
        placeholder={t('form.phone.field')}
        autoComplete="tel"
        prefix={<PhoneOutlined className="site-form-item-icon" />}
      />
      <Input
        name="currentPassword"
        type="password"
        placeholder={t('form.currentPassword.field')}
        autoComplete="current-password"
        prefix={<LockOutlined className="site-form-item-icon" />}
      />
      <Button type="primary" title={t('settings.updateProfile')} />
    </Form>
  );
};

export default UpdateProfileForm;
