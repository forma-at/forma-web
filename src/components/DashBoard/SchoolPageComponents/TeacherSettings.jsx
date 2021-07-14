import React, { useState } from 'react';
import { Input, Divider } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { Button, Form } from '../..';
import BasicModal from '../../Modals/BasicModal';
import styles from './SchoolPage.module.scss';

const TeacherSettings = ({ name, currentEmail, props }) => {
  const { t } = useTranslation();
  const [showUpdateProfile, setShowProfile] = useState(false);
  const [showUpdatePassword, setShowPassword] = useState(false);
  const [showDeleteAccount, setShowAccount] = useState(false);
  return (
    <div>
      <BasicModal onClose={() => setShowProfile(false)} show={showUpdateProfile}>
        <div className={styles.modalBlock}>
          <div className={styles.pageTitle}>Email</div>
          <Form>
            <div className={styles.marginedElement}>
              <Input style={{ width: '80%' }} placeholder="Enter New Email" />
            </div>
            <div className={styles.marginedElement}>
              <Input.Password style={{ width: '80%' }} placeholder="Password" />
            </div>
            <div className={styles.marginedElement}>
              <Button type="primary" title="Update" />
            </div>
          </Form>
        </div>
      </BasicModal>
      <BasicModal onClose={() => setShowPassword(false)} show={showUpdatePassword}>
        <div className={styles.modalBlock}>
          <div className={styles.pageTitle}>New Password</div>
          <Form>
            <div className={styles.marginedElement}>
              <Input
                name="old password"
                type="password"
                placeholder={t('auth.field.currPassword')}
                autoComplete="new-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
            </div>
            <div className={styles.marginedElement}>
              <Input
                name="new password"
                type="password"
                placeholder={t('auth.field.password')}
                autoComplete="new-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
            </div>
            <div className={styles.marginedElement}>
              <Input
                name="confirm"
                type="password"
                placeholder={t('auth.field.confirmPassword')}
                autoComplete="new-password"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
            </div>
            <div className={styles.marginedElement}>
              <Button type="primary" title="Update" />
            </div>
          </Form>
        </div>
      </BasicModal>
      <BasicModal onClose={() => setShowAccount(false)} show={showDeleteAccount}>
        <div>Account</div>
      </BasicModal>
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
            <div className={styles.clickText} onClick={() => setShowProfile(true)}>Update Email</div>
          </div>
        </div>
        <Divider className={styles.Divider} />
        <div className={styles.blockColumn}>
          <div className={styles.inputForm}>
            <div className={styles.fieldText}>Password</div>
            <div className={styles.infoText}>*********</div>
            <div className={styles.clickText} onClick={() => setShowPassword(true)}>Update Password</div>
          </div>
        </div>
        <Divider className={styles.Divider} />
        <div className={styles.blockColumn}>
          <div className={styles.inputForm}>
            <div className={styles.fieldText}>Delete my account</div>
            <div className={styles.clickText} onClick={() => setShowAccount(true)}>Delete account</div>
          </div>
        </div>
        <Divider className={styles.Divider} />
      </div>
    </div>
  );
};

export default TeacherSettings;
