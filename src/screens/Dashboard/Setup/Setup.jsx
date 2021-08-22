import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from '../../../store';
import { Logo } from '../../../components';
import SetupSchoolForm from './SetupSchoolForm';
import SetupTeacherForm from './SetupTeacherForm';
import styles from '../../../scss/Setup.module.scss';

const Setup = () => {
  const { t } = useTranslation();
  const { isSchoolAccount, isTeacherAccount } = useSelector((state) => state.user);

  return (
    <div className={styles.setupPage}>
      <div className={styles.setupContainer}>
        <div className={styles.setupContent}>
          <Logo small />
          <h1 className={styles.primaryText}>
            {isSchoolAccount && t('setup.schoolSetup')}
            {isTeacherAccount && t('setup.teacherSetup')}
          </h1>
          {isSchoolAccount && (
            <SetupSchoolForm />
          )}
          {isTeacherAccount && (
            <SetupTeacherForm />
          )}
        </div>
      </div>
    </div>
  );
};

export default Setup;
