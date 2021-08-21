import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import TeacherItem from './TeacherItem';
import styles from '../../../scss/SchoolPage.module.scss';

const TeacherList = ({ teachers, active, pending }) => {
  const { t } = useTranslation();
  return (
    <div className={styles.forApproveBlock}>
      {active && (
        <div className={styles.descriptiveTextContent}>
          <div className={styles.descriptiveText}>
            {t('teachers.accepted')}
          </div>
          <div className={styles.descriptiveText}>
            {t('teachers.remove')}
          </div>
        </div>
      )}
      {pending && (
        <div className={styles.descriptiveTextContentShow}>
          <div className={styles.descriptiveText}>
            {t('teachers.pending')}
          </div>
        </div>
      )}
      <Input
        className={styles.searchBar}
        placeholder={t('teachers.search')}
        allowClear
        size="large"
      />
      <div className={styles.scrollableList}>
        {teachers.map((teacher) => (
          <TeacherItem key={teacher.id} teacher={teacher} />
        ))}
      </div>
    </div>
  );
};

export default TeacherList;
