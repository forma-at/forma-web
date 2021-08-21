import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider } from 'antd';
import UpdateProfileForm from './UpdateProfileForm';
import UpdatePasswordForm from './UpdatePasswordForm';
import UpdateSchoolForm from './UpdateSchoolForm';
import DeleteAccountForm from './DeleteAccountForm';
import styles from '../../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const Settings = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className={styles.settingsContainer}>
        <div className={styles.pageTitle}>{t('settings.title')}</div>
        <Divider className={styles.Divider} />
        <div className={styles.verticalFormBlock}>
          <UpdateProfileForm />
          <Divider type="vertical" className={styles.Divider} />
          <UpdatePasswordForm />
        </div>
        <Divider className={styles.Divider} />
        <UpdateSchoolForm />
        <Divider className={styles.Divider} />
        <DeleteAccountForm />
      </div>
    </div>
  );
};

export default Settings;
