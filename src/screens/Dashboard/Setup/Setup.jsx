import React from 'react';
import { useSelector } from '../../../store';
import SchoolSetup from './SchoolSetup';
import TeacherSetup from './TeacherSetup';

const Setup = () => {
  const { isSchoolAccount, isTeacherAccount } = useSelector((state) => state.user);

  return (
    <div>
      {isSchoolAccount && (
        <SchoolSetup />
      )}
      {isTeacherAccount && (
        <TeacherSetup />
      )}
    </div>
  );
};

export default Setup;
