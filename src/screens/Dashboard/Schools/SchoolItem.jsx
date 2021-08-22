import React from 'react';
import { Button } from 'antd';
import { CloseOutlined, CheckCircleTwoTone, ClockCircleTwoTone, StopTwoTone } from '@ant-design/icons';
import { MembershipStatus } from '../../../types/Membership';
import styles from '../../../scss/Schools.module.scss';

const SchoolItem = ({ school }) => {
  const address = `${school.address.street}, ${school.address.zip} ${school.address.city}`;
  return (
    <div className={styles.schoolItem}>
      <div className={styles.schoolDetails}>{school.name}</div>
      <div className={styles.schoolDetails}>{address}</div>
      {school.status === MembershipStatus.active && (
        <div className={styles.schoolStatus}><CheckCircleTwoTone twoToneColor="#A2E96A" /></div>
      )}
      {school.status === MembershipStatus.pending && (
        <div className={styles.schoolStatus}><ClockCircleTwoTone twoToneColor="#B0D0FF" /></div>
      )}
      {school.status === MembershipStatus.rejected && (
        <div className={styles.schoolStatus}><StopTwoTone twoToneColor="#FCB778" /></div>
      )}
      <div className={styles.deleteButtonConatiner}>
        <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
      </div>
    </div>
  );
};
export default SchoolItem;
