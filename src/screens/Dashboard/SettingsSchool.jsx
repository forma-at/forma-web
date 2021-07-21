import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';
import MainScreen from '../../components/DashBoard/MainScreen';
import ScheduleData from '../../components/DashBoard/ScheduleData';
import TeacherForApprove from '../../components/DashBoard/SchoolPageComponents/TeacherForApprove';
import TeacherContainer from '../../components/DashBoard/SchoolPageComponents/TeacherContainer';
import TeacherApproved from '../../components/DashBoard/SchoolPageComponents/TeacherApproved';
import TeacherSettings from '../../components/DashBoard/TeacherPageComponents/TeacherSettings';
import Skills from '../../components/DashBoard/TeacherPageComponents/Skills';

const SettingsSchool = () => {
  const { t } = useTranslation();
  const show = true;
  return (
    <MainScreen>
      <Skills />
    </MainScreen>
  );
};

export default SettingsSchool;
