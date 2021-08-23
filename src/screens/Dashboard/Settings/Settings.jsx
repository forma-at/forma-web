import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider } from 'antd';
import { useSelector } from '../../../store';
import UpdateProfileForm from './UpdateProfileForm';
import UpdatePasswordForm from './UpdatePasswordForm';
import UpdateSchoolForm from './UpdateSchoolForm';
import DeleteAccountForm from './DeleteAccountForm';
import styles from '../../../scss/Settings.module.scss';

const Settings = () => {
  const { t } = useTranslation();
  const { isSchoolAccount } = useSelector((state) => state.user);

  return (
    <div className={styles.settingsPage}>
      <h1 className={styles.pageTitle}>{t('settings.title')}</h1>
      <Divider className={styles.divider} />
      <div className={styles.verticalFormBlock}>
        <UpdateProfileForm />
        <Divider type="vertical" className={styles.divider} />
        <UpdatePasswordForm />
      </div>
      {isSchoolAccount && (
        <>
          <Divider className={styles.divider} />
          <UpdateSchoolForm />
        </>
      )}
      <Divider className={styles.divider} />
      <DeleteAccountForm />
    </div>
  );
};

export default Settings;
