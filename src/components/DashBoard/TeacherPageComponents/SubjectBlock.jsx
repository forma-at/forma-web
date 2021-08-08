import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './TeacherPage.module.scss';

const SubjectBlock = ({ title, blockColor, onDelete }) => {

  return (
    <div className={styles.SubjectBlock} style={{ backgroundColor: blockColor }}>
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

export default SubjectBlock;
