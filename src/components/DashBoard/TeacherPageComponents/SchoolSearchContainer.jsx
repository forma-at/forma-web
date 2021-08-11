import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const TeacherContainer = ({ children }) => {
  // const onSearch = (value) => console.log(value);
  const { t } = useTranslation();
  return (
    <div className={styles.forApproveBlock}>
      <div className={styles.descriptiveTextContent}>
        <div className={styles.descriptiveText}>
          {t('dashboard.schoolSearch')}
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
