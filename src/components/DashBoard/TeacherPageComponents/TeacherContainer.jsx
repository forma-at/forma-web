import React from 'react';
import { Input } from 'antd';
import styles from './TeacherPage.module.scss';

const TeacherContainer = ({ children, approved }) => {
  //const onSearch = (value) => console.log(value);
  //Ask Andras about logic for text div
  if (!approved) {
    return (
      <div className={styles.forApproveBlock}>
        <div className={styles.descriptiveTextContentShow}>
          <div className={styles.descriptiveText}>
            Pending Requests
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
  }
  return (
    <div className={styles.forApproveBlock}>
      <div className={styles.descriptiveTextContent}>
        <div className={styles.descriptiveText}>
          Currently Working Teachers
        </div>
        <div className={styles.descriptiveText} id={styles.removeText}>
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
