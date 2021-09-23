import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Collapse, Empty, message } from 'antd';
import { MembershipStatus } from '../../../types/Membership';
import { useDispatch, useSelector, membershipsActions } from '../../../store';
import api from '../../../api';
import { Title } from '../../../components';
import TeacherList from './TeacherList';
import ViewTeacherModal from './ViewTeacherModal';
import styles from '../../../scss/Teachers.module.scss';

const Teachers = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { school } = useSelector((state) => state.user);
  const { memberships: teachers } = useSelector((state) => state.memberships);

  const [viewing, setViewing] = useState(null);

  const [teachersActive, setTeachersActive] = useState([]);
  const [teachersPending, setTeachersPending] = useState([]);

  const [activeKeys, setActiveKeys] = useState([]);

  useEffect(() => {
    api.getSchoolTeachers(school.id).then((response) => {
      dispatch(membershipsActions.set({ memberships: response.data.teachers }));
    });
  }, []);

  useEffect(() => {
    const active = teachers.filter((teacher) => teacher.status === MembershipStatus.active);
    const pending = teachers.filter((teacher) => teacher.status === MembershipStatus.pending);
    const keys = [];
    if (active.length) keys.push('active');
    if (pending.length) keys.push('pending');
    setTeachersActive(active);
    setTeachersPending(pending);
    setActiveKeys(keys);
  }, [teachers]);

  const acceptTeacher = async (teacher) => {
    try {
      const response = await api.updateMembership(school.id, teacher.id, MembershipStatus.active);
      dispatch(membershipsActions.update({ membership: response.data.membership }));
      message.success(t('teachers.actions.accept.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const rejectTeacher = async (teacher) => {
    try {
      const response = await api.updateMembership(school.id, teacher.id, MembershipStatus.rejected);
      dispatch(membershipsActions.update({ membership: response.data.membership }));
      message.success(t('teachers.actions.reject.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const removeTeacher = async (teacher) => {
    try {
      await api.deleteMembership(school.id, teacher.id);
      dispatch(membershipsActions.delete({ membershipId: teacher.id }));
      message.success(t('teachers.actions.remove.success', teacher), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  return (
    <div className={styles.teachersPage}>
      <Title>{t('teachers.title')}</Title>
      {!teachers.length ? (
        <Empty description={t('teachers.empty')} />
      ) : (
        <Collapse ghost activeKey={activeKeys} onChange={setActiveKeys}>
          <Collapse.Panel
            key="active"
            collapsible={teachersActive.length ? 'header' : 'disabled'}
            header={<h2>{t('teachers.header.active', { length: teachersActive.length })}</h2>}
            className={styles.teacherListSection}
          >
            <TeacherList
              teachers={teachersActive}
              viewTeacher={setViewing}
              removeTeacher={removeTeacher}
            />
          </Collapse.Panel>
          <Collapse.Panel
            key="pending"
            collapsible={teachersPending.length ? 'header' : 'disabled'}
            header={<h2>{t('teachers.header.pending', { length: teachersPending.length })}</h2>}
            className={styles.teacherListSection}
          >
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
