import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Collapse, Empty, message } from 'antd';
import { MembershipStatus } from '../../../types/Membership';
import { useDispatch, useSelector, membershipsActions } from '../../../store';
import api from '../../../api';
import { Title } from '../../../components';
import TeacherList from './TeacherList';
import ViewTeacherModal from './ViewTeacherModal';
import mockTeachers from '../../../mock/teachers.json';
import styles from '../../../scss/Teachers.module.scss';

const Teachers = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { school } = useSelector((state) => state.user);
  // const { memberships: teachers } = useSelector((state) => state.memberships);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    api.getSchoolTeachers(school.id).then((response) => {
      dispatch(membershipsActions.set({ memberships: response.data.teachers }));
    });
  }, []);

  const acceptTeacher = async (teacher) => {
    try {
      // const response = await api.updateMembership(school.id, teacher.id, MembershipStatus.active);
      // dispatch(membershipsActions.update({ membership: response.data.membership }));
      message.success(t('teachers.actions.accept.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const rejectTeacher = async (teacher) => {
    try {
      // const response = await api.updateMembership(school.id, teacher.id, MembershipStatus.rejected);
      // dispatch(membershipsActions.update({ membership: response.data.membership }));
      message.success(t('teachers.actions.reject.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const removeTeacher = async (teacher) => {
    try {
      // await api.deleteMembership(school.id, teacher.id);
      // dispatch(membershipsActions.delete({ membershipId: teacher.id }));
      message.success(t('teachers.actions.remove.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const teachers = mockTeachers;
  const teachersActive = teachers.filter((teacher) => teacher.status === MembershipStatus.active);
  const teachersPending = teachers.filter((teacher) => teacher.status === MembershipStatus.pending);

  return (
    <div className={styles.teachersPage}>
      <Title>{t('teachers.title')}</Title>
      {!teachers.length ? (
        <Empty description={t('teachers.empty')} />
      ) : (
        <Collapse ghost defaultActiveKey={[1]}>
          <Collapse.Panel key={1} header={<h2>{t('teachers.headerActive', { length: teachersActive.length })}</h2>}>
            <TeacherList
              teachers={teachersActive}
              viewTeacher={setViewing}
              removeTeacher={removeTeacher}
            />
          </Collapse.Panel>
          <Collapse.Panel key={2} header={<h2>{t('teachers.headerPending', { length: teachersActive.length })}</h2>}>
            <TeacherList
              teachers={teachersPending}
              viewTeacher={setViewing}
              acceptTeacher={acceptTeacher}
              rejectTeacher={rejectTeacher}
            />
          </Collapse.Panel>
        </Collapse>
      )}
      <ViewTeacherModal
        teacher={viewing}
        close={() => setViewing(null)}
      />
    </div>
  );
};

export default Teachers;
