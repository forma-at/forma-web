import React from 'react';
import { Input, Divider } from 'antd';
import { Button, Form } from '../../../components';
import styles from './TeacherPage.module.scss';

const TeacherSettings = ({ name, currentEmail, props }) => {
  //const onSearch = (value) => console.log(value);
  return (
    <div className={styles.settingsContainer}>
      <div className={styles.pageTitle}>Edit personal and school’s settings</div>
      <Divider className={styles.Divider} />
      <div className={styles.inputZone}>
        <div className={styles.blockColumn}>
          <Form className={styles.inputForm}>
            <div className={styles.fieldText}>First Name</div>
            <Input style={{ width: '60%' }} placeholder="First Name" />
          </Form>
          <Form className={styles.inputForm}>
            <div className={styles.fieldText}>Last Name</div>
            <Input style={{ width: '60%' }} placeholder="Last Name" />
          </Form>
        </div>
        <div className={styles.blockColumn}>
          <Form className={styles.inputForm}>
            <div className={styles.fieldText}>School's Name</div>
            <Input style={{ width: '60%' }} placeholder="School's Name" />
          </Form>
          <Form className={styles.inputForm}>
            <div className={styles.fieldText}>School's Address</div>
            <Input style={{ width: '60%' }} placeholder="School's Address" />
          </Form>
        </div>
      </div>
      <Divider className={styles.Divider} />
      <div className={styles.blockColumn}>
        <div className={styles.inputForm}>
          <div className={styles.fieldText}>Email Address</div>
          <div className={styles.infoText}>kristina.medvedeva@gmail.com</div>
          <div className={styles.clickText}>Update Email</div>
        </div>
      </div>
      <Divider className={styles.Divider} />
      <div className={styles.blockColumn}>
        <div className={styles.inputForm}>
          <div className={styles.fieldText}>Password</div>
          <div className={styles.infoText}>*********</div>
          <div className={styles.clickText}>Update Password</div>
        </div>
      </div>
      <Divider className={styles.Divider} />
      <div className={styles.blockColumn}>
        <div className={styles.inputForm}>
          <div className={styles.fieldText}>Delete my account</div>
          <div className={styles.clickText}>Delete account</div>
        </div>
      </div>
      <Divider className={styles.Divider} />
    </div>
  );
};

export default TeacherSettings;
