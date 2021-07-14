import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';
import MainScreen from '../../components/DashBoard/MainScreen';
import MainScreenTeacher from '../../components/DashBoard/MainScreenTeacher';
import ScheduleData from '../../components/DashBoard/ScheduleData';
import TeacherForApprove from '../../components/DashBoard/SchoolPageComponents/TeacherForApprove';
import TeacherContainer from '../../components/DashBoard/SchoolPageComponents/TeacherContainer';
import TeacherApproved from '../../components/DashBoard/SchoolPageComponents/TeacherApproved';
import TeacherSettings from '../../components/DashBoard/SchoolPageComponents/TeacherSettings';
import SchoolSearchContainer from '../../components/DashBoard/TeacherPageComponents/SchoolSearchContainer';

const Home = () => {
  const { t } = useTranslation();
  const show = true;
  return (
    <MainScreenTeacher>
      <SchoolSearchContainer>jaiohiod</SchoolSearchContainer>
    </MainScreenTeacher>
  );
};

export default Home;
