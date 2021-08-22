import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from '../../../store';
import { Logo } from '../../../components';
import SetupSchoolForm from './SetupSchoolForm';
import SetupTeacherForm from './SetupTeacherForm';
import styles from '../../../scss/AuthBlock.module.scss';

const Setup = () => {
  const { t } = useTranslation();
  const { isSchoolAccount, isTeacherAccount } = useSelector((state) => state.user);

  return (
    <div className={styles.setup}>
      <div className={styles.mainblockWhite}>
        <div className={styles.authElementsBlock2}>
          <div>
            <p className={styles.primaryText}>
              {isSchoolAccount && t('setup.schoolSetup')}
              {isTeacherAccount && t('setup.teacherSetup')}
            </p>
          </div>
          <Logo small />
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
