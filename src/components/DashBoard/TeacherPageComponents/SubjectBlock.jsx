import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './TeacherPage.module.scss';

const SubjectBlock = (props) => {
  const name = props.title;
  const color = props.blockColor;
  const { onDelete } = props;

  return (
    <div className={styles.SubjectBlock} style={{ backgroundColor: color }}>
      {name}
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
