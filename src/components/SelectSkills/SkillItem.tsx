import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './SelectSkills.module.scss';

interface SkillItemProps {
  title: string;
  color: string;
  onDelete: () => void;
}

const SkillItem = ({ title, color, onDelete }: SkillItemProps) => {
  return (
    <div className={styles.item} style={{ backgroundColor: color }}>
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

export default SkillItem;
