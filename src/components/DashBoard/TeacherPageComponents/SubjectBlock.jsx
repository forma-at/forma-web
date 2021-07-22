import React from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const SubjectBlock = (props) => {
  //const onSearch = (value) => console.log(value);
  const name = props.title;
  return (
    <div className={styles.SubjectBlock}>
      {name}
    </div>
  );
};

export default SubjectBlock;
