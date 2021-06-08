import React from 'react';
import { Input, Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './TeacherPage.module.scss';

const TeacherApproved = ({ name, email, props }) => {
  return (
    <div className={styles.teacherContainer}>
      <div className={styles.primaryText}>{ name }</div>
      <div className={styles.primaryText}>{ email }</div>
      <div className={styles.deleteButtonConatiner}>
        <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
      </div>
    </div>
  );
};

export default TeacherApproved;
