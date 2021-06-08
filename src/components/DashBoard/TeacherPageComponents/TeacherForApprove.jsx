import React from 'react';
import { Input, Button } from 'antd';
import styles from './TeacherPage.module.scss';

const TeacherForApprove = ({ name, email, props }) => {
  //const onSearch = (value) => console.log(value);
  return (
    <div className={styles.teacherContainer}>
      <div className={styles.primaryText}>{ name }</div>
      <div className={styles.primaryText}>{ email }</div>
      <div>
        <Button className={styles.approveButton} type="primary" shape="round" size="default">Approve</Button>
        <Button className={styles.rejectButton} type="primary" shape="round" size="default">Reject</Button>
      </div>
    </div>
  );
};

export default TeacherForApprove;
