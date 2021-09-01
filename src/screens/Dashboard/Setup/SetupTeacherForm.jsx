import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import api from '../../../api';
import { Alert, Button, Form, SelectSkills } from '../../../components';
import { useDispatch, useSelector, teacherActions, userActions } from '../../../store';

const SetupTeacherForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [alert, setAlert] = useState({});

  const teacherSetupInitialValues = {
    subjects: [],
    languages: [],
  };

  const teacherSetupValidationSchema = yup.object({
    subjects: yup.array().of(yup.string()).min(1, t('form.teacher.subjects.required')),
    languages: yup.array().of(yup.string()).min(1, t('form.teacher.languages.required')),
  });

  const teacherSetupOnSubmit = async ({ subjects, languages }, actions) => {
    try {
      const response = await api.createTeacher(subjects, languages);
      dispatch(teacherActions.update({ teacher: response.data.teacher }));
      dispatch(userActions.update({ user, teacher: response.data.teacher }));
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('subjects' in details) actions.setFieldError('subjects', t('form.teacher.subjects.invalid'));
        if ('languages' in details) actions.setFieldError('languages', t('form.teacher.languages.invalid'));
        setAlert({ error: t('setup.error.teacherSetup') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(teacherActions.reset());
  };

  return (
    <Form
      name="teacherSetup"
      initialValues={teacherSetupInitialValues}
      validationSchema={teacherSetupValidationSchema}
      onSubmit={teacherSetupOnSubmit}
    >
      <Alert error={alert.error} showIcon />
      <SelectSkills
        name="subjects"
        type="subjects"
        placeholder={t('form.teacher.subjects.field')}
      />
      <SelectSkills
        name="languages"
        type="languages"
        placeholder={t('form.teacher.languages.field')}
      />
      <Button type="primary" title={t('setup.continue')} />
      <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
    </Form>
  );
};

export default SetupTeacherForm;
