import React, { useState } from 'react';
import { Select } from 'antd';
import styles from './TeacherPage.module.scss';
import SubjectBlock from './SubjectBlock';

const Skills = ({ children }) => {
  const { Option } = Select;
  const subjectsFull = [
    { id: 0, title: 'Physics', color: '#D8DEFF' },
    { id: 1, title: 'Mathematics', color: '#FFEBD9' },
    { id: 2, title: 'PE', color: '#F0D1FF' },
    { id: 3, title: 'Terveystieto', color: '#F3F4B0' },
    { id: 4, title: 'Chemistry', color: '#E0FFC8' },
    { id: 5, title: 'Religion', color: '#FAC9FE' },
    { id: 6, title: 'History', color: '#B9FFF3' },
  ];
  const subjectsInitial = [];
  const [subjects, setTheArray] = useState(subjectsInitial);

  //function for getting a color of a current chosen subject
  const getCurrentColor = (currentTitle) => {
    return subjectsFull.find(({ title }) => title === currentTitle).color;
  };

  //listOfAllSubjects is a list for a selector on the line 52.
  const listOfAllSubjects = subjectsFull.map((subjectOption) => {
    return (
      <Option value={subjectOption.title}>{subjectOption.title}</Option>
    );
  });

  //pushes a value from Option list to an array of added Subjects
  function onChange(value) {
    setTheArray((prevState) => [...prevState, value]);
    subjects.push(value);
  }

  //returns a list off new Subjects
  const listOfNewSubjects = subjects.map((subject) => {
    return (
      <SubjectBlock title={subject} blockColor={getCurrentColor(subject)} />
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
