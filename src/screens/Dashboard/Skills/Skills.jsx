import React, { useState } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { subjectColors, languageColors } from '../../../assets/colors/colors';
import SubjectItem from './SubjectItem';
import mockSubjects from '../../../mock/subjects.json';
import mockLanguages from '../../../mock/languages.json';
import styles from '../../../scss/TeacherPage.module.scss';

const Skills = () => {
  const { t } = useTranslation();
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
    setSubjects((prevState) => prevState.filter((l) => l !== language));
  };

  const filterFunction = (inputValue, option) => {
    return option.children.toLowerCase().includes(inputValue.toLowerCase());
  };

  return (
    <div>
      <div className={styles.skillsBlock}>
        <div className={styles.pageTitle}>{t('skills.subjects')}</div>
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
        <div className={styles.grid}>
          {subjects.map((subject) => (
            <SubjectItem
              key={subject}
              title={t(`subjects.${subject}`)}
              color={subjectColors[subject]}
              onDelete={() => onDeleteSubject(subject)}
            />
          ))}
        </div>
        <div className={styles.skillsBlock}>
          <div className={styles.pageTitle}>{t('skills.languages')}</div>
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
          <div className={styles.grid}>
            {languages.map((language) => (
              <SubjectItem
                key={language}
                title={t(`languages.${language}`)}
                color={languageColors[language]}
                onDelete={() => onDeleteLanguage(language)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
