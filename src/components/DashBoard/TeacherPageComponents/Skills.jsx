import React, { useState } from 'react';
import { Input, Select } from 'antd';
import styles from './TeacherPage.module.scss';
import SubjectBlock from './SubjectBlock';

const Skills = ({ children }) => {
  const { Option } = Select;
  const subjectsInitial = ['Matematiikka', 'Fysiikka', 'Kemia', 'Uskonto'];
  const [subjects, setTheArray] = useState(subjectsInitial);

  function onChange(value) {
    setTheArray((prevState) => [...prevState, value]);
    subjects.push(value);
    console.log(subjects);
  }

  return (
    <div>
      <div className={styles.skillsBlock}>
        <div className={styles.subjectList}>
          <SubjectBlock title={subjects[0]} />
          <SubjectBlock title={subjects[1]} />
          <SubjectBlock title={subjects[2]} />
          <SubjectBlock title={subjects[3]} />
          <SubjectBlock title={subjects[4]} />
          <SubjectBlock title={subjects[5]} />
        </div>
        <div className={styles.subjectList}>
          <SubjectBlock title={subjects[6]} />
          <SubjectBlock title={subjects[7]} />
          <SubjectBlock title={subjects[8]} />
          <SubjectBlock title={subjects[9]} />
          <SubjectBlock title={subjects[10]} />
          <SubjectBlock title={subjects[11]} />
        </div>
        <div className={styles.subjectList}>
          <SubjectBlock title={subjects[6]} />
          <SubjectBlock title={subjects[7]} />
          <SubjectBlock title={subjects[8]} />
          <SubjectBlock title={subjects[9]} />
          <SubjectBlock title={subjects[10]} />
          <SubjectBlock title={subjects[11]} />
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
            <Option value="Venaja">Venaja</Option>
            <Option value="Liikunta">Liikunta</Option>
            <Option value="Kotitalous">Kotitalous</Option>
            <Option value="Uskonto">Uskonto</Option>
          </Select>
        </div>
      </div>
      <div className={styles.skillsBlock} />
    </div>
  );
};

export default Skills;
