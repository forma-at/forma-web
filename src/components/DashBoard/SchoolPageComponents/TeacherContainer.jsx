import React from 'react';
import { Input } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './SchoolPage.module.scss';

const TeacherContainer = ({ children, approved }) => {
  // const onSearch = (value) => console.log(value);
  const { t } = useTranslation();
  if (!approved) {
    return (
      <div className={styles.forApproveBlock}>
        <div className={styles.descriptiveTextContentShow}>
          <div className={styles.descriptiveText}>
            {t('dashboard.teachers.pending')}
          </div>
        </div>
        <Input
          className={styles.searchBar}
          placeholder="Search"
          allowClear
          size="large"
        />
        <div className={styles.scrollableList}>
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className={styles.forApproveBlock}>
      <div className={styles.descriptiveTextContent}>
        <div className={styles.descriptiveText}>
          {t('dashboard.teachers.current')}
        </div>
        <div className={styles.descriptiveText}>
          {t('dashboard.teachers.remove')}
        </div>
      </div>
      <Input
        className={styles.searchBar}
        placeholder="Search"
        allowClear
        size="large"
      />
      <div className={styles.scrollableList}>
        {children}
      </div>
    </div>
  );
};

export default TeacherContainer;
