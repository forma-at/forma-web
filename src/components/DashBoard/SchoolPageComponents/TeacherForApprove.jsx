import React from 'react';
import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './SchoolPage.module.scss';

const TeacherForApprove = ({ name, email, props }) => {
  // const onSearch = (value) => console.log(value);
  const { t } = useTranslation();
  return (
    <div className={styles.teacherContainer}>
      <div className={styles.primaryText}>{name}</div>
      <div className={styles.primaryText}>{email}</div>
      <div>
        <Button className={styles.approveButton} type="primary" shape="round" size="default">
          {t('dashboard.teachers.approve')}
        </Button>
        <Button className={styles.rejectButton} type="primary" shape="round" size="default">
          {t('dashboard.teachers.reject')}
        </Button>
      </div>
    </div>
  );
};

export default TeacherForApprove;
