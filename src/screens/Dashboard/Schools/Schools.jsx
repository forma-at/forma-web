import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Collapse, Empty, message } from 'antd';
import { MembershipStatus } from '../../../types/Membership';
import { membershipsActions, useDispatch, useSelector } from '../../../store';
import api from '../../../api';
import { Title } from '../../../components';
import SchoolList from './SchoolList';
import BrowseSchoolsModal from './BrowseSchoolsModal';
import ViewSchoolModal from './ViewSchoolModal';
import styles from '../../../scss/Schools.module.scss';

const Schools = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { teacher } = useSelector((state) => state.user);
  const { memberships: schools } = useSelector((state) => state.memberships);

  const [viewing, setViewing] = useState(null);
  const [isBrowseOpen, setIsBrowseOpen] = useState(false);

  const [schoolsActive, setSchoolsActive] = useState([]);
  const [schoolsPending, setSchoolsPending] = useState([]);
  const [schoolsRejected, setSchoolsRejected] = useState([]);

  const [allSchools, setAllSchools] = useState([]);
  const [schoolsAvailable, setSchoolsAvailable] = useState([]);

  const [activeKeys, setActiveKeys] = useState([]);

  useEffect(() => {
    api.getTeacherSchools(teacher.id).then((response) => {
      dispatch(membershipsActions.set({ memberships: response.data.schools }));
    });
    api.getAllSchools().then((response) => {
      setAllSchools(response.data.schools);
    });
  }, []);

  useEffect(() => {
    const active = schools.filter((school) => school.status === MembershipStatus.active);
    const pending = schools.filter((school) => school.status === MembershipStatus.pending);
    const rejected = schools.filter((school) => school.status === MembershipStatus.rejected);
    const keys = [];
    if (active.length) keys.push('active');
    if (pending.length) keys.push('pending');
    if (rejected.length) keys.push('rejected');
    setSchoolsActive(active);
    setSchoolsPending(pending);
    setSchoolsRejected(rejected);
    setActiveKeys(keys);
  }, [schools]);

  useEffect(() => {
    const available = allSchools.filter((school) => !schools.find((s) => s.id === school.id));
    setSchoolsAvailable(available);
  }, [schools, allSchools]);

  const joinSchool = async (school) => {
    try {
      const response = await api.createMembership(school.id);
      dispatch(membershipsActions.add({ membership: response.data.membership }));
      message.success(t('schools.apply.success', { name: school.name }), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const leaveSchool = async (school) => {
    try {
      await api.deleteMembership(school.id, teacher.id);
      dispatch(membershipsActions.delete({ membershipId: school.id }));
      message.success(t(`schools.delete.${school.status}.success`, { name: school.name }), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  return (
    <div className={styles.schoolsPage}>
      <Title>{t('schools.title')}</Title>
      {!schools.length ? (
        <Empty description={t('schools.empty')}>
          <Button type="primary" onClick={() => setIsBrowseOpen(true)}>{t('schools.browse.title')}</Button>
        </Empty>
      ) : (
        <div>
          <Button type="primary" onClick={() => setIsBrowseOpen(true)}>{t('schools.browse.title')}</Button>
          <Collapse ghost activeKey={activeKeys} onChange={setActiveKeys} className={styles.schoolListContainer}>
            <Collapse.Panel
              key="active"
              collapsible={schoolsActive.length ? 'header' : 'disabled'}
              header={<h2>{t('schools.header.active', { length: schoolsActive.length })}</h2>}
              className={styles.schoolListSection}
            >
              <SchoolList schools={schoolsActive} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
            <Collapse.Panel
              key="pending"
              collapsible={schoolsPending.length ? 'header' : 'disabled'}
              header={<h2>{t('schools.header.pending', { length: schoolsPending.length })}</h2>}
              className={styles.schoolListSection}
            >
              <SchoolList schools={schoolsPending} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
            <Collapse.Panel
              key="rejected"
              collapsible={schoolsRejected.length ? 'header' : 'disabled'}
              header={<h2>{t('schools.header.rejected', { length: schoolsRejected.length })}</h2>}
              className={styles.schoolListSection}
            >
              <SchoolList schools={schoolsRejected} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
          </Collapse>
        </div>
      )}
      <BrowseSchoolsModal
        visible={isBrowseOpen}
        schools={schoolsAvailable}
        viewSchool={setViewing}
        close={() => setIsBrowseOpen(false)}
      />
      <ViewSchoolModal
        school={viewing}
        joinSchool={joinSchool}
        close={() => setViewing(null)}
        closeAll={() => {
          setIsBrowseOpen(false);
          setViewing(null);
        }}
      />
    </div>
  );
};

export default Schools;
