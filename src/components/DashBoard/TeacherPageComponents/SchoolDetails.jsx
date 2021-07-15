import React from 'react';
import { Input, Button } from 'antd';
import { CloseOutlined, CheckCircleTwoTone, ClockCircleTwoTone, StopTwoTone } from '@ant-design/icons';
import styles from './TeacherPage.module.scss';

const SchoolList = ({ name, address, status, props }) => {

  if (status === 'Approved') {
    return (
      <div className={styles.teacherContainer}>
        <div className={styles.primaryText}>{ name }</div>
        <div className={styles.primaryText}>{ address }</div>
        <div className={styles.status}><CheckCircleTwoTone twoToneColor="#A2E96A" className={styles.statusA} /></div>
        <div className={styles.deleteButtonConatiner}>
          <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
        </div>
      </div>
    );
  }

  if (status === 'Pending') {
    return (
      <div className={styles.teacherContainer}>
        <div className={styles.primaryText}>{ name }</div>
        <div className={styles.primaryText}>{ address }</div>
        <div className={styles.status}><ClockCircleTwoTone twoToneColor="#B0D0FF" className={styles.statusP} /></div>
        <div className={styles.deleteButtonConatiner}>
          <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
        </div>
      </div>
    );
  }
  if (status === 'Declined') {
    return (
      <div className={styles.teacherContainer}>
        <div className={styles.primaryText}>{ name }</div>
        <div className={styles.primaryText}>{ address }</div>
        <div className={styles.status}><StopTwoTone twoToneColor="#FCB778" className={styles.statusD} /></div>
        <div className={styles.deleteButtonConatiner}>
          <Button className={styles.deleteButton} type="primary" shape="circle" size="large" icon={<CloseOutlined />} />
        </div>
      </div>
    );
  }
};
export default SchoolList;
