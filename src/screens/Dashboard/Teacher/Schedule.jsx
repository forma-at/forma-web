import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreenTeacher from '../../../components/DashBoard/MainScreenTeacher';
import ScheduleData from '../../../components/DashBoard/ScheduleData';
import classes from '../../../scss/Teacher.module.scss';

const Schedule = () => {
  const { t } = useTranslation();

  return (
    <div>
      <ScheduleData />
    </div>

  );
};

export default Schedule;
