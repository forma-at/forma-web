import React, { useState } from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const SubjectBlock = (props) => {
  const name = props.title;
  return (
    <div className={styles.SubjectBlock}>
      {name}
    </div>
  );
};

export default SubjectBlock;
