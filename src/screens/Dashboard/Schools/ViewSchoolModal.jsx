import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import Icon, { CheckCircleOutlined, ClockCircleOutlined, EnvironmentOutlined, StopOutlined } from '@ant-design/icons';
import { addressToString, getLinkToOSM } from '../../../utils/helpers';
import { MembershipStatus } from '../../../types/Membership';
import styles from '../../../scss/Schools.module.scss';

const ViewSchoolModal = ({ school, joinSchool, close, closeAll }) => {
  const { t } = useTranslation();

  const isMemberAlready = !!school?.status;

  const joinSchoolAndClose = () => {
    joinSchool(school);
    closeAll();
  };

  if (!school) return null;
  return (
    <Modal
      visible={true}
      title={school.name}
      footer={isMemberAlready ? null : undefined}
      okText={t('schools.view.apply')}
      onOk={() => (isMemberAlready ? close() : joinSchoolAndClose())}
      cancelText={t('schools.view.back')}
      onCancel={() => close()}
    >
      <h3>{t('schools.view.name')}</h3>
      <p>{school.name}</p>
      {isMemberAlready && (
        <>
          <h3>{t('schools.view.status')}</h3>
          <div className={styles.schoolViewStatus}>
            <p>{t(`schools.status.${school.status}`)}</p>
            {school.status === MembershipStatus.active && (
              <Icon component={CheckCircleOutlined} className={styles.statusIconActive} />
            )}
            {school.status === MembershipStatus.pending && (
              <Icon component={ClockCircleOutlined} className={styles.statusIconPending} />
            )}
            {school.status === MembershipStatus.rejected && (
              <Icon component={StopOutlined} className={styles.statusIconRejected} />
            )}
          </div>
        </>
      )}
      <h3>{t('schools.view.address')}</h3>
      <p>{addressToString(school.address)}</p>
      <a href={getLinkToOSM(school.address)} target="_blank" rel="noreferrer" className={styles.schoolViewOSMLink}>
        <p>{t('schools.view.openstreetmaps')}</p>
        <Icon component={EnvironmentOutlined} />
      </a>
      <h3>{t('schools.view.description')}</h3>
      <p>{school.description || '-'}</p>
    </Modal>
  );
};

export default ViewSchoolModal;
