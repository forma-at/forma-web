import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';
import MainScreen from '../../components/DashBoard/MainScreen';
import ScheduleData from '../../components/DashBoard/ScheduleData';
import TeacherForApprove from '../../components/DashBoard/TeacherPageComponents/TeacherForApprove';
import TeacherContainer from '../../components/DashBoard/TeacherPageComponents/TeacherContainer';
import TeacherApproved from '../../components/DashBoard/TeacherPageComponents/TeacherApproved';

const Home = () => {
  const { t } = useTranslation();
  const show = true;
  return (
    <MainScreen>
      <TeacherContainer approved={show}>
        <TeacherApproved name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherApproved name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherApproved name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherApproved name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherApproved name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherApproved name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherApproved name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherApproved name="Andras Adam" email="andrasa@gmail.com" />
      </TeacherContainer>
      <TeacherContainer>
        <TeacherForApprove name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherForApprove name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherForApprove name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherForApprove name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherForApprove name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherForApprove name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherForApprove name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherForApprove name="Andras Adam" email="andrasa@gmail.com" />
        <TeacherForApprove name="Vasily Davydov" email="vasily.davydov@aaltoes.com" />
        <TeacherForApprove name="Andras Adam" email="andrasa@gmail.com" />
      </TeacherContainer>
    </MainScreen>
  );
};

export default Home;
