import React from 'react';
import { MembershipStatus } from '../../../types/Membership';
import TeacherList from './TeacherList';

const Teachers = () => {
  const teachers = [
    { id: 0, firstName: 'Vasily', lastName: 'Davydov', email: 'vasilyd@forma.fi', status: 'active' },
    { id: 1, firstName: 'András', lastName: 'Ádám', email: 'andrasa@forma.fi', status: 'active' },
    { id: 2, firstName: 'Joona', lastName: 'Jalonen', email: 'joonaj@forma.fi', status: 'pending' },
    { id: 3, firstName: 'Kimi', lastName: 'Raikkonen', email: 'kimir@forma.fi', status: 'pending' },
  ];

  return (
    <div>
      <TeacherList active teachers={teachers.filter((teacher) => teacher.status === MembershipStatus.active)} />
      <TeacherList pending teachers={teachers.filter((teacher) => teacher.status === MembershipStatus.pending)} />
    </div>
  );
};

export default Teachers;
