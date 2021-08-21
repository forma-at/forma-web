import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import { useDispatch, useSelector, schoolActions } from '../../../../store';
import { Alert, Button, Form, Input } from '../../../../components';
import api from '../../../../api';
import styles from '../../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const UpdateSchoolForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { school } = useSelector((state) => state.school);
  const [alert, setAlert] = useState({});

  const updateSchoolInitialValues = {
    name: school.name,
    street: school.address.street,
    zip: school.address.zip,
    city: school.address.city,
    state: school.address.state,
    country: school.address.country,
    description: school.description ?? '',
  };

  const updateSchoolValidationSchema = yup.object({
    name: yup.string().required(t('form.school.name.required')),
    street: yup.string().required(t('form.school.street.required')),
    zip: yup.string().required(t('form.school.zip.required')),
    city: yup.string().required(t('form.school.city.required')),
    state: yup.string().required(t('form.school.state.required')),
    country: yup.string().required(t('form.school.country.required')),
    description: yup.string(),
  });

  const updateSchoolOnSubmit = async ({ name, street, zip, city, state, country, description }) => {
    try {
      const address = { street, zip, city, state, country };
      const response = await api.updateSchool(school.id, { name, address, description });
      dispatch(schoolActions.update({ school: response.data.school }));
      setAlert({ success: t('settings.success.updateSchool') });
    } catch (err) {
      if (err?.response?.status === 400) {
        setAlert({ error: t('settings.error.updateSchool') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <Form
      name="updateSchool"
      initialValues={updateSchoolInitialValues}
      validationSchema={updateSchoolValidationSchema}
      onSubmit={updateSchoolOnSubmit}
      className={styles.inputForm}
    >
      <h3>{t('settings.updateSchool')}</h3>
      <Alert error={alert.error} success={alert.success} showIcon />
      <Input
        name="name"
        placeholder={t('form.school.name.field')}
      />
      <Input
        name="street"
        placeholder={t('form.school.street.field')}
      />
      <Input
        name="zip"
        placeholder={t('form.school.zip.field')}
      />
      <Input
        name="city"
        placeholder={t('form.school.city.field')}
      />
      <Input
        name="state"
        placeholder={t('form.school.state.field')}
      />
      <Input
        name="description"
        placeholder={t('form.school.description.field')}
      />
      <Button type="primary" title={t('settings.updateSchool')} />
    </Form>
  );
};

export default UpdateSchoolForm;
