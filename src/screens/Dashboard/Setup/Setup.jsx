import React from 'react';
import { useSelector } from '../../../store';
import { UserType } from '../../../types/User';
import SchoolSetup from './SchoolSetup';
import TeacherSetup from './TeacherSetup';

const Setup = () => {
  const { user } = useSelector((state) => state.user);

  return (
    <div>
      {user.type === UserType.school && (
        <SchoolSetup />
      )}
      {user.type === UserType.teacher && (
        <TeacherSetup />
      )}
    </div>
  );
};

export default Setup;
