import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreen from '../../../components/DashBoard/MainScreen';
import SchoolSettings from '../../../components/DashBoard/SchoolPageComponents/SchoolSettings';
import classes from '../../../scss/School.module.scss';

const Settings = () => {
  const { t } = useTranslation();

  return (
    <MainScreen>
      <SchoolSettings name="Andras Adam" currentEmail="andrasa@gmail.com" />
    </MainScreen>
  );
};

export default Settings;
