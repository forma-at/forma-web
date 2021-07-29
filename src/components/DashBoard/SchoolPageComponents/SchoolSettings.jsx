import React, { useState } from 'react';
import { Input, Divider } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { Button, Form } from '../..';
import BasicModal from '../../Modals/BasicModal';
import styles from './SchoolPage.module.scss';

const SchoolSettings = ({ firstName, lastName, currentEmail, schoolName, schoolAddress, props }) => {
  const { t } = useTranslation();
  const [showUpdateName, setShowName] = useState(false);
  const [showUpdateProfile, setShowProfile] = useState(false);
  const [showUpdatePassword, setShowPassword] = useState(false);
  const [showDeleteAccount, setShowAccount] = useState(false);
  return (
    <div>
      <BasicModal onClose={() => setShowName(false)} show={showUpdateName}>
        <div className={styles.modalBlock}>
          <div className={styles.pageTitle}>Name Lastname</div>
          <Form>
            <div className={styles.marginedElement}>
              <Input style={{ width: '80%' }} placeholder={firstName} />
            </div>
            <div className={styles.marginedElement}>
              <Input style={{ width: '80%' }} placeholder={lastName} />
            </div>
            <div className={styles.marginedElement}>
              <Button type="primary" title="Update" />
            </div>
          </Form>
        </div>
      </BasicModal>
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
            <div className={styles.inputForm}>
              <Form>
                <div className={styles.fieldText}>Firstname</div>
                <Input className={styles.infoText} placeholder={firstName} style={{ width: '60%' }} disabled />
                <div className={styles.fieldText}>Lastname</div>
                <Input className={styles.infoText} placeholder={lastName} style={{ width: '60%' }} disabled />
                <div className={styles.clickText} onClick={() => setShowName(true)}>Update Peronal Details</div>
              </Form>
            </div>
          </div>
          <div className={styles.blockColumn}>
            <div className={styles.inputForm}>
              <Form>
                <div className={styles.fieldText}>School's Name</div>
                <Input className={styles.infoText} placeholder={schoolName} style={{ width: '60%' }} disabled />
                <div className={styles.fieldText}>School's Address</div>
                <Input className={styles.infoText} placeholder={schoolAddress} style={{ width: '60%' }} disabled />
                <div className={styles.clickText} onClick={() => setShowName(true)}>Update School Details</div>
              </Form>
            </div>
          </div>
        </div>
        <Divider className={styles.Divider} />
        <div className={styles.blockColumn}>
          <div className={styles.inputForm}>
            <Form>
              <div className={styles.fieldText}>Email Address</div>
              <Input className={styles.infoText} placeholder={currentEmail} style={{ width: '80%' }} disabled />
              <div className={styles.clickText} onClick={() => setShowProfile(true)}>Update Email</div>
            </Form>
          </div>
        </div>
        <Divider className={styles.Divider} />
        <div className={styles.blockColumn}>
          <div className={styles.inputForm}>
            <Form>
              <div className={styles.fieldText}>Password</div>
              <Input className={styles.infoText} placeholder="***********" style={{ width: '45%' }} disabled />
              <div className={styles.clickText} onClick={() => setShowPassword(true)}>Update Password</div>
            </Form>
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

export default SchoolSettings;
