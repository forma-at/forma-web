import React from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';
import SubjectBlock from './SubjectBlock';

const Skills = ({ children }) => {
  //const onSearch = (value) => console.log(value);
  return (
    <div>
      <div className={styles.skillsBlock}>
        <div className={styles.subjectList}>
          <SubjectBlock>Matematiikka</SubjectBlock>
          <SubjectBlock>Fysiikka</SubjectBlock>
          <SubjectBlock>Kemia</SubjectBlock>
          <SubjectBlock>Uskonto</SubjectBlock>
          <SubjectBlock>Matematiikka</SubjectBlock>
          <SubjectBlock>Uskonto</SubjectBlock>
        </div>
        <div className={styles.subjectList}>
          <SubjectBlock>Matematiikka</SubjectBlock>
          <SubjectBlock>Fysiikka</SubjectBlock>
          <SubjectBlock>Kemia</SubjectBlock>
          <SubjectBlock>Uskonto</SubjectBlock>
          <SubjectBlock>Matematiikka</SubjectBlock>
          <SubjectBlock>Uskonto</SubjectBlock>
        </div>
      </div>
      <div className={styles.skillsBlock} />
    </div>
  );
};

export default Skills;
