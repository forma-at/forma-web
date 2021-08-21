import React from 'react';
import { Button } from 'antd';
import { CloseOutlined, CheckCircleTwoTone, ClockCircleTwoTone, StopTwoTone } from '@ant-design/icons';
import styles from '../../../scss/TeacherPage.module.scss';
import { MembershipStatus } from '../../../types/Membership';

const SchoolItem = ({ school }) => {
  const address = `${school.address.street}, ${school.address.zip} ${school.address.city}`;
  return (
    <div className={styles.teacherContainer}>
      <div className={styles.primaryText}>{school.name}</div>
      <div className={styles.primaryText}>{address}</div>
      {school.status === MembershipStatus.active && (
        <div className={styles.status}><CheckCircleTwoTone twoToneColor="#A2E96A" /></div>
      )}
      {school.status === MembershipStatus.pending && (
        <div className={styles.status}><ClockCircleTwoTone twoToneColor="#B0D0FF" /></div>
      )}
      {school.status === MembershipStatus.rejected && (
        <div className={styles.status}><StopTwoTone twoToneColor="#FCB778" /></div>
      )}
      <div className={styles.deleteButtonConatiner}>
        <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
      </div>
    </div>
  );
};
export default SchoolItem;
