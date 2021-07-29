import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../../scss/School.module.scss';
import MainScreen from '../../../components/DashBoard/MainScreen';
import ScheduleData from '../../../components/DashBoard/ScheduleData';

const Schedule = () => {
  const { t } = useTranslation();

  return (
    <div>
      <ScheduleData />
    </div>
  );
};

export default Schedule;
