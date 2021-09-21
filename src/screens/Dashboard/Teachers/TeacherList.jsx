import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, List, Modal } from 'antd';
import Icon, { ExclamationCircleOutlined } from '@ant-design/icons';
import { MembershipStatus } from '../../../types/Membership';
import styles from '../../../scss/Teachers.module.scss';

const TeacherList = ({ teachers, viewTeacher, acceptTeacher, rejectTeacher, removeTeacher }) => {
  const { t } = useTranslation();

  const acceptTeacherWithConfirm = (teacher) => {
    Modal.confirm({
      title: t('teachers.actions.accept.title'),
      content: t('teachers.actions.accept.content', teacher),
      okText: t('teachers.actions.accept.ok'),
      cancelText: t('teachers.actions.accept.cancel'),
      okButtonProps: { className: styles.successButton },
      icon: <Icon component={ExclamationCircleOutlined} className={styles.successIcon} />,
      onOk: () => acceptTeacher(teacher),
    });
  };

  const rejectTeacherWithConfirm = (teacher) => {
    Modal.confirm({
      title: t('teachers.actions.reject.title'),
      content: t('teachers.actions.reject.content', teacher),
      okText: t('teachers.actions.reject.ok'),
      cancelText: t('teachers.actions.reject.cancel'),
      okButtonProps: { className: styles.warningButton },
      icon: <Icon component={ExclamationCircleOutlined} className={styles.warningIcon} />,
      onOk: () => rejectTeacher(teacher),
    });
  };

  const removeTeacherWithConfirm = (teacher) => {
    Modal.confirm({
      title: t('teachers.actions.remove.title'),
      content: t('teachers.actions.remove.content', teacher),
      okText: t('teachers.actions.remove.ok'),
      cancelText: t('teachers.actions.remove.cancel'),
      okButtonProps: { className: styles.dangerButton },
      icon: <Icon component={ExclamationCircleOutlined} className={styles.dangerIcon} />,
      onOk: () => removeTeacher(teacher),
    });
  };

  return (
    <List
      itemLayout="horizontal"
      dataSource={teachers}
      className={styles.teacherList}
      renderItem={(teacher) => (
        <div key={teacher.id} className={styles.teacherItem}>
          <span>
            <b onClick={() => viewTeacher(teacher)}>{teacher.firstName} {teacher.lastName}, </b>
            <i>{teacher.email}</i>
          </span>
          <Button type="ghost" onClick={() => viewTeacher(teacher)}>
            {t('teachers.details')}
          </Button>
          {teacher.status === MembershipStatus.active && (
            <Button onClick={() => removeTeacherWithConfirm(teacher)} className={styles.dangerButton}>
              {t('teachers.actions.remove.button')}
            </Button>
          )}
          {teacher.status === MembershipStatus.pending && (
            <>
              <Button onClick={() => acceptTeacherWithConfirm(teacher)} className={styles.successButton}>
                {t('teachers.actions.accept.button')}
              </Button>
              <Button onClick={() => rejectTeacherWithConfirm(teacher)} className={styles.warningButton}>
                {t('teachers.actions.reject.button')}
              </Button>
            </>
          )}
        </div>
      )}
    />
  );
};

export default TeacherList;
