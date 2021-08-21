import React from 'react';
import { MembershipStatus } from '../../../types/Membership';
import TeacherList from './TeacherList';
import mockTeachers from '../../../mock/teachers.json';

const Teachers = () => {
  return (
    <div>
      <TeacherList active teachers={mockTeachers.filter((teacher) => teacher.status === MembershipStatus.active)} />
      <TeacherList pending teachers={mockTeachers.filter((teacher) => teacher.status === MembershipStatus.pending)} />
    </div>
  );
};

export default Teachers;
