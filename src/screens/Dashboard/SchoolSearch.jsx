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
import SchoolDetails from '../../components/DashBoard/TeacherPageComponents/SchoolDetails';

const SchoolSearch = () => {
  const { t } = useTranslation();
  const show = true;
  return (
    <MainScreenTeacher>
      <SchoolSearchContainer>
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
      </SchoolSearchContainer>
    </MainScreenTeacher>
  );
};

export default SchoolSearch;
