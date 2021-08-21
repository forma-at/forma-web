import React, { useState } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import SubjectBlock from './SubjectBlock';
import styles from '../../../scss/TeacherPage.module.scss';

const Skills = ({ children }) => {
  const { t } = useTranslation();
  const { Option } = Select;
  const subjectsFull = [
    { id: 'physics', color: '#D8DEFF' },
    { id: 'math', color: '#FFEBD9' },
    { id: 'pe', color: '#F0D1FF' },
    { id: 'health', color: '#F3F4B0' },
    { id: 'chem', color: '#E0FFC8' },
    { id: 'religion', color: '#FAC9FE' },
    { id: 'history', color: '#B9FFF3' },
  ];
  const langsFull = [
    { id: 'finnish', color: '#D8DEFF' },
    { id: 'english', color: '#FFEBD9' },
    { id: 'swedish', color: '#F0D1FF' },
    { id: 'french', color: '#F3F4B0' },
    { id: 'spanish', color: '#E0FFC8' },
  ];
  const subjectsInitial = [];
  const langsInitial = [];
  const [subjects, setSubjects] = useState(subjectsInitial);
  const [langs, setLangs] = useState(langsInitial);

  //  FUNCTIONS FOR SUBJECTS
  const getCurrentColorS = (currentId) => {
    return subjectsFull.find(({ id }) => id === currentId).color;
  };

  const listOfAllSubjects = subjectsFull.map((subjectsList) => {
    return (
      <Option value={subjectsList.id}>{t(`subjects.${subjectsList.id}`)}</Option>
    );
  });

  const onChangeSubjects = (value) => {
    if (subjects.find((doubled) => doubled === value) !== value) {
      setSubjects((prevState) => [...prevState, value]);
      subjects.push(value);
    }
  };

  const listOfNewSubjects = subjects.map((subject) => {
    return (
      <SubjectBlock
        title={t(`subjects.${subject}`)}
        blockColor={getCurrentColorS(subject)}
        onDelete={() => setSubjects((prevState) => prevState.filter((s) => s !== subject))}
      />
    );
  });

  //  FUNCTIONS FOR LANGUAGES
  const getCurrentColorL = (currentId) => {
    return langsFull.find(({ id }) => id === currentId).color;
  };

  const listOfAllLangs = langsFull.map((langsList) => {
    return (
      <Option value={langsList.id}>{t(`langs.${langsList.id}`)}</Option>
    );
  });

  const onChangeLangs = (value) => {
    if (langs.find((doubled) => doubled === value) !== value) {
      setLangs((prevState) => [...prevState, value]);
      langs.push(value);
    }
  };

  const listOfNewLangs = langs.map((lang) => {
    return (
      <SubjectBlock
        title={t(`langs.${lang}`)}
        blockColor={getCurrentColorL(lang)}
        onDelete={() => setSubjects((prevState) => prevState.filter((l) => l !== lang))}
      />
    );
  });
  return (
    <div>
      <div className={styles.skillsBlock}>
        <div className={styles.pageTitle}>{t('dashboard.teacher.skills')}</div>
        <Select
          showSearch
          style={{ width: 200, margin: 25 }}
          placeholder={t('form.teacher.subjects.field')}
          optionFilterProp="children"
          onChange={onChangeSubjects}
          filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
        >
          {listOfAllSubjects}
        </Select>
        <div className={styles.grid}>
          {listOfNewSubjects}
        </div>
        <div className={styles.skillsBlock}>
          <div className={styles.pageTitle}>{t('dashboard.teacher.langs')}</div>
          <Select
            showSearch
            style={{ width: 200, margin: 25 }}
            placeholder={t('form.teacher.languages.field')}
            optionFilterProp="children"
            onChange={onChangeLangs}
            filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
          >
            {listOfAllLangs}
          </Select>
          <div className={styles.grid}>
            {listOfNewLangs}
          </div>
        </div>
      </div>
    </div>

  );
};

export default Skills;
