import styles from './TeacherPage.module.scss';

const SubjectBlock = (props) => {
  const name = props.title;
  const color = props.blockColor;

  return (
    <div className={styles.SubjectBlock} style={{ backgroundColor: color }}>
      {name}
    </div>
  );
};

export default SubjectBlock;
