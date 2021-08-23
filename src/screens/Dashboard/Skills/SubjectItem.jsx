import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from '../../../scss/Skills.module.scss';

const SubjectItem = ({ title, color, onDelete }) => {
  return (
    <div className={styles.subjectItem} style={{ backgroundColor: color }}>
      {title}
      <Button
        className={styles.deleteButton}
        type="primary"
        shape="circle"
        size="small"
        icon={<CloseOutlined />}
        onClick={onDelete}
      />
    </div>
  );
};

export default SubjectItem;
