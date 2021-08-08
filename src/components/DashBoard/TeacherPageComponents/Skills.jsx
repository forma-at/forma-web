import React, { useState } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './TeacherPage.module.scss';
import SubjectBlock from './SubjectBlock';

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
  const subjectsInitial = [];
  const [subjects, setSubjects] = useState(subjectsInitial);

  // function for getting a color of a current chosen subject
  const getCurrentColor = (currentId) => {
    return subjectsFull.find(({ id }) => id === currentId).color;
  };

  // listOfAllSubjects is a list for a selector on the line 52.
  const listOfAllSubjects = subjectsFull.map((subjectsList) => {
    return (
      <Option value={subjectsList.id}>{t(`subjects.${subjectsList.id}`)}</Option>
    );
  });

  // pushes a value from Option list to an array of added Subjects
  function onChange(value) {
    // Checking if the value alredy exists in the array of own subjects and then pushing it
    if (subjects.find((doubled) => doubled === value) !== value) {
      setSubjects((prevState) => [...prevState, value]);
      subjects.push(value);
    }
  }

  // returns a list off new Subjects
  const listOfNewSubjects = subjects.map((subject) => {
    return (
      <SubjectBlock
        title={t(`subjects.${subject}`)}
        blockColor={getCurrentColor(subject)}
        onDelete={() => setSubjects((prevState) => prevState.filter((s) => s !== subject))}
      />
    );
  });

  return (
    <div>
      <div className={styles.skillsBlock}>
        <div className={styles.subjectList}>
          {listOfNewSubjects}
        </div>
        <div className={styles.searchBlock}>
          <Select
            showSearch
            style={{ width: 200, margin: 25 }}
            placeholder="Select a person"
            optionFilterProp="children"
            onChange={onChange}
            filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
          >
            {listOfAllSubjects}
          </Select>
        </div>
      </div>
      <div className={styles.skillsBlock} />
    </div>
  );
};

export default Skills;
