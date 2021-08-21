import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { MembershipStatus } from '../../../types/Membership';
import styles from '../../../scss/SchoolPage.module.scss';

const TeacherItem = ({ teacher }) => {
  const { t } = useTranslation();
  return (
    <div className={styles.teacherContainer}>
      <div className={styles.primaryText}>{teacher.firstName} {teacher.lastName}</div>
      <div className={styles.primaryText}>{teacher.email}</div>
      {teacher.status === MembershipStatus.active && (
        <div className={styles.deleteButtonConatiner}>
          <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
        </div>
      )}
      {teacher.status === MembershipStatus.pending && (
        <div>
          <Button className={styles.approveButton} type="primary" shape="round" size="default">
            {t('teachers.approve')}
          </Button>
          <Button className={styles.rejectButton} type="primary" shape="round" size="default">
            {t('teachers.reject')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default TeacherItem;
