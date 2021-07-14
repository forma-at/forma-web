import React from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const TeacherContainer = ({ children }) => {
  //const onSearch = (value) => console.log(value);
  return (
    <div className={styles.forApproveBlock}>
      <div className={styles.descriptiveTextContent}>
        <div className={styles.descriptiveText}>
          Search Schools to join
        </div>
        <div className={styles.descriptiveText}>
          Remove
        </div>
      </div>
      <Input
        className={styles.searchBar}
        placeholder="Search"
        allowClear
        size="large"
      />
      <div className={styles.scrollableList}>
        { children }
      </div>
    </div>
  );
};

export default TeacherContainer;
