import React from 'react';
import { useTranslation } from 'react-i18next';
import TeacherSettings from '../../../components/DashBoard/TeacherPageComponents/TeacherSettings';
import { useDispatch, useSelector, teacherActions, userActions } from '../../../store';

const Settings = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.user);

  return (
    <div>
      <TeacherSettings firstName={user.firstName} lastName={user.lastName} currentEmail={user.email} />
    </div>
  );
};

export default Settings;
