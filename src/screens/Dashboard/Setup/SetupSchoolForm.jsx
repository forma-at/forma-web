import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import api from '../../../api';
import { Alert, Button, Form, Input, TextArea } from '../../../components';
import { useDispatch, useSelector, schoolActions, userActions } from '../../../store';

const SetupSchoolForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [alert, setAlert] = useState({});

  const schoolSetupInitialValues = {
    name: '',
    street: '',
    zip: '',
    city: '',
    state: '',
    country: 'Finland',
    description: '',
  };

  const schoolSetupValidationSchema = yup.object({
    name: yup.string().required(t('form.school.name.required')),
    street: yup.string().required(t('form.school.street.required')),
    zip: yup.string().required(t('form.school.zip.required')),
    city: yup.string().required(t('form.school.city.required')),
    state: yup.string().required(t('form.school.state.required')),
    country: yup.string().required(t('form.school.country.required')),
    description: yup.string(),
  });

  const schoolSetupOnSubmit = async ({ name, street, zip, city, state, country, description }) => {
    try {
      const address = { street, zip, city, state, country };
      const response = await api.createSchool(name, address, description);
      dispatch(schoolActions.update({ school: response.data.school }));
      dispatch(userActions.update({ user, school: response.data.school }));
    } catch (err) {
      if (err?.response?.status === 400) {
        setAlert({ error: t('setup.error.schoolSetup') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(schoolActions.reset());
  };

  return (
    <Form
      name="schoolSetup"
      initialValues={schoolSetupInitialValues}
      validationSchema={schoolSetupValidationSchema}
      onSubmit={schoolSetupOnSubmit}
    >
      <Alert error={alert.error} showIcon />
      <Input
        name="name"
        placeholder={t('form.school.name.field')}
      />
      <Input
        name="street"
        placeholder={t('form.school.street.field')}
      />
      <Input.Group compact>
        <Input
          name="zip"
          placeholder={t('form.school.zip.field')}
        />
        <Input
          name="city"
          placeholder={t('form.school.city.field')}
        />
      </Input.Group>
      <Input
        name="state"
        placeholder={t('form.school.state.field')}
      />
      <TextArea
        name="description"
        placeholder={t('form.school.description.field')}
        rows={5}
      />
      <Button type="primary" title={t('setup.continue')} />
      <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
    </Form>
  );
};

export default SetupSchoolForm;
