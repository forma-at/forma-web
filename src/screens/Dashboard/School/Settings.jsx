import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreen from '../../../components/DashBoard/MainScreen';
import SchoolSettings from '../../../components/DashBoard/SchoolPageComponents/SchoolSettings';
import { useDispatch, useSelector, teacherActions, userActions } from '../../../store';
import classes from '../../../scss/School.module.scss';

const Settings = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.user);

  return (
    <div>
      <SchoolSettings
        firstName={user.firstName}
        lastName={user.lastName}
        currentEmail={user.email}
        schoolName="Metropolia UAS"
        schoolAddress="Karaportti 11"
      />
    </div>
  );
};

export default Settings;
