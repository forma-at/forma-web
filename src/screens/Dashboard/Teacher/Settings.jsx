import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreenTeacher from '../../../components/DashBoard/MainScreenTeacher';
import TeacherSettings from '../../../components/DashBoard/TeacherPageComponents/TeacherSettings';
import classes from '../../../scss/Teacher.module.scss';

const Settings = () => {
  const { t } = useTranslation();

  return (
    <MainScreenTeacher>
      <TeacherSettings name="Vasily Davydov" currentEmail="vasilyd@forma.fi" />
    </MainScreenTeacher>
  );
};

export default Settings;
