import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, List, Modal } from 'antd';
import Icon, { ExclamationCircleOutlined } from '@ant-design/icons';
import { addressToString } from '../../../utils/helpers';
import styles from '../../../scss/Schools.module.scss';

const SchoolList = ({ schools, viewSchool, leaveSchool }) => {
  const { t } = useTranslation();

  const leaveSchoolWithConfirm = (school) => {
    Modal.confirm({
      okType: 'danger',
      title: t(`schools.delete.${school.status}.title`),
      okText: t(`schools.delete.${school.status}.ok`),
      cancelText: t(`schools.delete.${school.status}.cancel`),
      content: t(`schools.delete.${school.status}.content`, { name: school.name }),
      icon: <Icon component={ExclamationCircleOutlined} className={styles.errorIcon} />,
      onOk: async () => leaveSchool(school),
    });
  };

  return (
    <List
      itemLayout="horizontal"
      dataSource={schools}
      className={styles.schoolList}
      renderItem={(school) => (
        <div key={school.id} className={styles.schoolItem}>
          <span>
            <b onClick={() => viewSchool(school)}>{school.name}, </b>
            <i>{addressToString(school.address)}</i>
          </span>
          <Button type="ghost" onClick={() => viewSchool(school)}>{t('schools.details')}</Button>
          <Button type="danger" onClick={() => leaveSchoolWithConfirm(school)}>
            {t(`schools.delete.${school.status}.button`)}
          </Button>
        </div>
      )}
    />
  );
};

export default SchoolList;
