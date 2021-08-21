import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider } from 'antd';
import UpdateProfileForm from './Settings/UpdateProfileForm';
import UpdatePasswordForm from './Settings/UpdatePasswordForm';
import UpdateSchoolForm from './Settings/UpdateSchoolForm';
import DeleteAccountForm from './Settings/DeleteAccountForm';
import styles from '../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const Settings = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className={styles.settingsContainer}>
        <div className={styles.pageTitle}>{t('settings.title')}</div>
        <Divider className={styles.Divider} />
        <UpdateProfileForm />
        <Divider className={styles.Divider} />
        <UpdatePasswordForm />
        <Divider className={styles.Divider} />
        <UpdateSchoolForm />
        <Divider className={styles.Divider} />
        <DeleteAccountForm />
      </div>
    </div>
  );
};

export default Settings;
