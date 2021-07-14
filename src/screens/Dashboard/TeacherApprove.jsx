import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';
import MainScreen from '../../components/DashBoard/MainScreen';
import ScheduleData from '../../components/DashBoard/ScheduleData';
import TeacherForApprove from '../../components/DashBoard/TeacherPageComponents/TeacherForApprove';
import TeacherContainer from '../../components/DashBoard/TeacherPageComponents/TeacherContainer';
import TeacherApproved from '../../components/DashBoard/TeacherPageComponents/TeacherApproved';
import TeacherSettings from '../../components/DashBoard/TeacherPageComponents/TeacherSettings';

const TeacherApprove = () => {
  const { t } = useTranslation();
  const show = true;
  return (
    <MainScreen>
      <TeacherContainer approved="true">
        <TeacherApproved name="Vasily Davydov" email="vasilyd@forma.fi" />
        <TeacherApproved name="Andras Adam" email="andrasa@forma.fi" />
      </TeacherContainer>
      <TeacherContainer>
        <TeacherForApprove name="Joona Jalonen" email="joonaj@forma.fi" />
        <TeacherForApprove name="Kimi Raikkonen" email="kimir@forma.fi" />
      </TeacherContainer>
    </MainScreen>
  );
};

export default TeacherApprove;
