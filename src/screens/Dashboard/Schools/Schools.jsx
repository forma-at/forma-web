import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import SchoolItem from './SchoolItem';
import mockSchools from '../../../mock/schools.json';
import styles from '../../../scss/TeacherPage.module.scss';

const Schools = () => {
  const { t } = useTranslation();
  return (
    <div>
      <div className={styles.forApproveBlock}>
        <div className={styles.descriptiveTextContent}>
          <div className={styles.descriptiveText}>
            {t('schools.searchTitle')}
          </div>
        </div>
        <Input
          className={styles.searchBar}
          placeholder={t('schools.search')}
          allowClear
          size="large"
        />
        <div className={styles.scrollableList}>
          {mockSchools.map((school) => (
            <SchoolItem key={school.id} school={school} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schools;
