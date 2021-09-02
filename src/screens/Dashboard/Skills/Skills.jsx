import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as yup from 'yup';
import api from '../../../api';
import { Alert, Button, Form, SelectSkills } from '../../../components';
import { useDispatch, useSelector, teacherActions } from '../../../store';
import styles from '../../../scss/Skills.module.scss';

const Skills = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { teacher } = useSelector((state) => state.teacher);
  const [alert, setAlert] = useState({});

  const updateTeacherInitialValues = {
    subjects: teacher.subjects,
    languages: teacher.languages,
  };

  const updateTeacherValidationSchema = yup.object({
    subjects: yup.array().of(yup.string()).min(1, t('form.teacher.subjects.required')),
    languages: yup.array().of(yup.string()).min(1, t('form.teacher.languages.required')),
  });

  const updateTeacherOnSubmit = async ({ subjects, languages }, actions) => {
    try {
      const response = await api.updateTeacher(teacher.id, { subjects, languages });
      dispatch(teacherActions.update({ teacher: response.data.teacher }));
      setAlert({ success: t('skills.success.update') });
    } catch (err) {
      if (err?.response?.status === 400) {
        const { details } = err.response.data;
        if ('subjects' in details) actions.setFieldError('subjects', t('form.teacher.subjects.invalid'));
        if ('languages' in details) actions.setFieldError('languages', t('form.teacher.languages.invalid'));
        setAlert({ error: t('skills.error.update') });
      } else {
        setAlert({ error: t('general.error.unexpected') });
      }
    }
  };

  return (
    <div className={styles.skillsPage}>
      <Form
        initialValues={updateTeacherInitialValues}
        validationSchema={updateTeacherValidationSchema}
        onSubmit={updateTeacherOnSubmit}
        name="updateTeacher"
      >
        <Alert error={alert.error} success={alert.success} showIcon />
        <h3 className={styles.primaryText}>{t('skills.subjects')}</h3>
        <SelectSkills
          name="subjects"
          type="subjects"
          placeholder={t('form.teacher.subjects.field')}
        />
        <h3 className={styles.primaryText}>{t('skills.languages')}</h3>
        <SelectSkills
          name="languages"
          type="languages"
          placeholder={t('form.teacher.languages.field')}
        />
        <Button type="primary" title={t('skills.update')} />
      </Form>
    </div>
  );
};

export default Skills;
