import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import SchoolItem from './SchoolItem';
import mockSchools from '../../../mock/schools.json';
import styles from '../../../scss/Schools.module.scss';

const Schools = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.schoolsPage}>
      <div className={styles.searchContainer}>
        <p className={styles.searchTitle}>{t('schools.searchTitle')}</p>
        <Input
          className={styles.searchBar}
          placeholder={t('schools.search')}
          allowClear
          size="large"
        />
      </div>
      <div className={styles.schoolList}>
        {mockSchools.map((school) => (
          <SchoolItem key={school.id} school={school} />
        ))}
      </div>
    </div>
  );
};

export default Schools;
