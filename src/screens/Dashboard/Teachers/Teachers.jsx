import React from 'react';
import { MembershipStatus } from '../../../types/Membership';
import TeacherList from './TeacherList';
import mockTeachers from '../../../mock/teachers.json';
import styles from '../../../scss/Teachers.module.scss';

const Teachers = () => {
  return (
    <div className={styles.teachersPage}>
      <TeacherList active teachers={mockTeachers.filter((teacher) => teacher.status === MembershipStatus.active)} />
      <TeacherList pending teachers={mockTeachers.filter((teacher) => teacher.status === MembershipStatus.pending)} />
    </div>
  );
};

export default Teachers;
