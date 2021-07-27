import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreenTeacher from '../../../components/DashBoard/MainScreenTeacher';
import SchoolSearchContainer from '../../../components/DashBoard/TeacherPageComponents/SchoolSearchContainer';
import SchoolDetails from '../../../components/DashBoard/TeacherPageComponents/SchoolDetails';
import classes from '../../../scss/Teacher.module.scss';

const Schools = () => {
  const { t } = useTranslation();

  return (
    <MainScreenTeacher>
      <SchoolSearchContainer>
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
      </SchoolSearchContainer>
    </MainScreenTeacher>
  );
};

export default Schools;
