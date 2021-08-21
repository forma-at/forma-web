import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider } from 'antd';
import { useSelector } from '../../../store';
import { UserType } from '../../../types/User';
import UpdateProfileForm from './UpdateProfileForm';
import UpdatePasswordForm from './UpdatePasswordForm';
import UpdateSchoolForm from './UpdateSchoolForm';
import DeleteAccountForm from './DeleteAccountForm';
import styles from '../../../components/DashBoard/SchoolPageComponents/SchoolPage.module.scss';

const Settings = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.user);

  return (
    <div className={styles.settingsContainer}>
      <h1 className={styles.pageTitle}>{t('settings.title')}</h1>
      <Divider className={styles.Divider} />
      <div className={styles.verticalFormBlock}>
        <UpdateProfileForm />
        <Divider type="vertical" className={styles.Divider} />
        <UpdatePasswordForm />
      </div>
      {user.type === UserType.school && (
        <>
          <Divider className={styles.Divider} />
          <UpdateSchoolForm />
        </>
      )}
      <Divider className={styles.Divider} />
      <DeleteAccountForm />
    </div>
  );
};

export default Settings;
