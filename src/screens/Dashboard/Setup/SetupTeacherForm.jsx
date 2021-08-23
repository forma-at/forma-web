import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'antd';
import { subjectColors, languageColors } from '../../../assets/colors/colors';
import { Button, Form } from '../../../components';
import { useDispatch, userActions, teacherActions } from '../../../store';
import SubjectItem from '../Skills/SubjectItem';
import mockSubjects from '../../../mock/subjects.json';
import mockLanguages from '../../../mock/languages.json';
import styles from '../../../scss/Setup.module.scss';

const SetupTeacherForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [subjects, setSubjects] = useState([]);
  const [languages, setLanguages] = useState([]);
  const { Option } = Select;

  const onSelectSubject = (value) => {
    if (!subjects.includes(value)) setSubjects(((prevState) => [...prevState, value]));
  };

  const onDeleteSubject = (subject) => {
    setSubjects((prevState) => prevState.filter((s) => s !== subject));
  };

  const onSelectLanguage = (value) => {
    if (!languages.includes(value)) setLanguages((prevState) => [...prevState, value]);
  };

  const onDeleteLanguage = (language) => {
    setLanguages((prevState) => prevState.filter((l) => l !== language));
  };

  const filterFunction = (inputValue, option) => {
    return option.children.toLowerCase().includes(inputValue.toLowerCase());
  };

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(teacherActions.reset());
  };

  return (
    <Form>
      <Select
        showSearch
        style={{ width: 200, margin: 25 }}
        placeholder={t('form.teacher.subjects.field')}
        optionFilterProp="children"
        onChange={onSelectSubject}
        filterOption={filterFunction}
      >
        {mockSubjects.map((subject) => (
          <Option key={subject} value={subject}>{t(`subjects.${subject}`)}</Option>
        ))}
      </Select>
      <div className={styles.subjectList}>
        {subjects.map((subject) => (
          <SubjectItem
            key={subject}
            title={t(`subjects.${subject}`)}
            color={subjectColors[subject]}
            onDelete={() => onDeleteSubject(subject)}
          />
        ))}
      </div>
      <Select
        showSearch
        style={{ width: 200, margin: 25 }}
        placeholder={t('form.teacher.languages.field')}
        optionFilterProp="children"
        onChange={onSelectLanguage}
        filterOption={filterFunction}
      >
        {mockLanguages.map((language) => (
          <Option key={language} value={language}>{t(`languages.${language}`)}</Option>
        ))}
      </Select>
      <div className={styles.subjectList}>
        {languages.map((language) => (
          <SubjectItem
            key={language}
            title={t(`languages.${language}`)}
            color={languageColors[language]}
            onDelete={() => onDeleteLanguage(language)}
          />
        ))}
      </div>
      <Button type="primary" title={t('setup.continue')} />
      <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
    </Form>
  );
};

export default SetupTeacherForm;
