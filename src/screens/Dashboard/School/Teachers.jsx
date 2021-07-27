import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreen from '../../../components/DashBoard/MainScreen';
import TeacherApproved from '../../../components/DashBoard/SchoolPageComponents/TeacherApproved';
import TeacherContainer from '../../../components/DashBoard/SchoolPageComponents/TeacherContainer';
import TeacherForApprove from '../../../components/DashBoard/SchoolPageComponents/TeacherForApprove';
import classes from '../../../scss/School.module.scss';

const Teachers = () => {
  const { t } = useTranslation();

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

export default Teachers;
