import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import TeacherItem from './TeacherItem';
import styles from '../../../scss/Teachers.module.scss';

const TeacherList = ({ teachers, active, pending }) => {
  const { t } = useTranslation();
  return (
    <div className={styles.teacherBlock}>
      {active && (
        <div className={styles.descriptionContainer}>
          <div className={styles.descriptionText}>
            {t('teachers.accepted')}
          </div>
          <div className={styles.descriptionText}>
            {t('teachers.remove')}
          </div>
        </div>
      )}
      {pending && (
        <div className={styles.descriptionContainer}>
          <div className={styles.descriptionText}>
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
      <div className={styles.teacherList}>
        {teachers.map((teacher) => (
          <TeacherItem key={teacher.id} teacher={teacher} />
        ))}
      </div>
    </div>
  );
};

export default TeacherList;
