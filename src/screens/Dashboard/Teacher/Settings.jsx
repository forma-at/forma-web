import React from 'react';
import TeacherSettings from '../../../components/DashBoard/TeacherPageComponents/TeacherSettings';
import { useSelector } from '../../../store';

const Settings = () => {
  const { user } = useSelector((state) => state.user);

  return (
    <div>
      <TeacherSettings firstName={user.firstName} lastName={user.lastName} currentEmail={user.email} />
    </div>
  );
};

export default Settings;
