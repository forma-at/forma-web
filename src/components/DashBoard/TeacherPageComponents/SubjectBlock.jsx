import React from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const SubjectBlock = ({ children }) => {
  //const onSearch = (value) => console.log(value);
  return (
    <div className={styles.SubjectBlock}>
      {children}
    </div>
  );
};

export default SubjectBlock;
