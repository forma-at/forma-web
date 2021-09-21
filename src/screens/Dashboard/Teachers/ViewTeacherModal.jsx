import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Tag } from 'antd';
import Icon, { CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { subjectColors, languageColors } from '../../../assets/colors/colors';
import { MembershipStatus } from '../../../types/Membership';
import styles from '../../../scss/Teachers.module.scss';

const ViewTeacherModal = ({ teacher, close }) => {
  const { t } = useTranslation();

  if (!teacher) return null;
  return (
    <Modal
      visible={true}
      title={`${teacher.firstName} ${teacher.lastName}`}
      footer={null}
      onCancel={() => close()}
    >
      <h3>{t('teachers.view.name')}</h3>
      <p>{teacher.firstName} {teacher.lastName}</p>
      <h3>{t('teachers.view.status')}</h3>
      <div className={styles.teacherViewStatus}>
        <p>{t(`teachers.status.${teacher.status}`)}</p>
        {teacher.status === MembershipStatus.active && (
          <Icon component={CheckCircleOutlined} className={styles.statusIconActive} />
        )}
        {teacher.status === MembershipStatus.pending && (
          <Icon component={ClockCircleOutlined} className={styles.statusIconPending} />
        )}
      </div>
      <h3>{t('teachers.view.contact')}</h3>
      <p>
        <a href={`mailto:${teacher.email}`} target="_blank" rel="noreferrer">{teacher.email}</a>
        {teacher.phone && ', '}
        {teacher.phone && (
          <a href={`tel:${teacher.phone}`} target="_blank" rel="noreferrer">{teacher.phone}</a>
        )}
      </p>
      <h3>{t('teachers.view.subjects')}</h3>
      <div>
        {teacher.subjects.map((subject) => (
          <Tag color={subjectColors[subject]} className={styles.skill}>{t(`subjects.${subject}`)}</Tag>
        ))}
      </div>
      <h3>{t('teachers.view.languages')}</h3>
      <div>
        {teacher.languages.map((language) => (
          <Tag color={languageColors[language]} className={styles.skill}>{t(`languages.${language}`)}</Tag>
        ))}
      </div>
    </Modal>
  );
};

export default ViewTeacherModal;
