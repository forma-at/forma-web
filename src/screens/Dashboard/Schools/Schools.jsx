import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import SchoolItem from './SchoolItem';
import styles from '../../../scss/TeacherPage.module.scss';

const Schools = () => {
  const { t } = useTranslation();

  const schools = [
    { id: 0, name: 'School 1', address: { street: 'Street 1', zip: '234734', city: 'Espoo' }, status: 'active' },
    { id: 1, name: 'School 2', address: { street: 'Street 2', zip: '834674', city: 'Helsinki' }, status: 'pending' },
    { id: 2, name: 'School 3', address: { street: 'Street 3', zip: '832645', city: 'Vantaa' }, status: 'rejected' },
    { id: 3, name: 'School 4', address: { street: 'Street 4', zip: '324677', city: 'Espoo' }, status: 'pending' },
    { id: 4, name: 'School 5', address: { street: 'Street 5', zip: '234734', city: 'Espoo' }, status: 'active' },
    { id: 5, name: 'School 6', address: { street: 'Street 6', zip: '834674', city: 'Helsinki' }, status: 'pending' },
    { id: 6, name: 'School 7', address: { street: 'Street 7', zip: '832645', city: 'Vantaa' }, status: 'rejected' },
    { id: 7, name: 'School 8', address: { street: 'Street 8', zip: '324677', city: 'Espoo' }, status: 'pending' },
    { id: 8, name: 'School 9', address: { street: 'Street 9', zip: '234734', city: 'Espoo' }, status: 'active' },
    { id: 9, name: 'School 10', address: { street: 'Street 10', zip: '834674', city: 'Helsinki' }, status: 'pending' },
    { id: 10, name: 'School 11', address: { street: 'Street 11', zip: '832645', city: 'Vantaa' }, status: 'rejected' },
    { id: 11, name: 'School 12', address: { street: 'Street 12', zip: '324677', city: 'Espoo' }, status: 'pending' },
  ];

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
          {schools.map((school) => (
            <SchoolItem key={school.id} school={school} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schools;
