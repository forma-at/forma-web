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
import mockSchools from '../../../mock/schools.json';
import styles from '../../../scss/Schools.module.scss';

const Schools = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { teacher } = useSelector((state) => state.user);
  // const { memberships: schools } = useSelector((state) => state.memberships);
  const [viewing, setViewing] = useState(null);
  const [isBrowseOpen, setIsBrowseOpen] = useState(false);

  useEffect(() => {
    api.getTeacherSchools(teacher.id).then((response) => {
      dispatch(membershipsActions.set({ memberships: response.data.schools }));
    });
  }, []);

  const joinSchool = async (school) => {
    try {
      // const response = await api.createMembership(school.id);
      // dispatch(membershipsActions.add({ membership: response.data.membership }));
      message.success(t('schools.apply.success', { name: school.name }), 5);
    } catch (error) {
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const leaveSchool = async (school) => {
    try {
      // await api.deleteMembership(school.id, teacher.id);
      // dispatch(membershipsActions.delete({ membershipId: school.id }));
      message.success(t(`schools.delete.${school.status}.success`, { name: school.name }), 5);
    } catch (error) {
      console.error(error);
      message.error(t('general.error.unexpected'), 5);
    }
  };

  const joinedSchools = mockSchools.filter((school) => school.status);
  const publicSchools = mockSchools.filter((school) => !school.status);
  const schoolsActive = joinedSchools.filter((school) => school.status === MembershipStatus.active);
  const schoolsPending = joinedSchools.filter((school) => school.status === MembershipStatus.pending);
  const schoolsRejected = joinedSchools.filter((school) => school.status === MembershipStatus.rejected);

  return (
    <div className={styles.schoolsPage}>
      <Title>{t('schools.title')}</Title>
      {!joinedSchools.length ? (
        <Empty description={t('schools.empty')}>
          <Button type="primary" onClick={() => setIsBrowseOpen(true)}>{t('schools.browse.title')}</Button>
        </Empty>
      ) : (
        <div>
          <Button type="primary" onClick={() => setIsBrowseOpen(true)}>{t('schools.browse.title')}</Button>
          <Collapse ghost defaultActiveKey={[1]} className={styles.schoolListContainer}>
            <Collapse.Panel key={1} header={<h2>{t('schools.headerActive', { length: schoolsActive.length })}</h2>}>
              <SchoolList schools={schoolsActive} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
            <Collapse.Panel key={2} header={<h2>{t('schools.headerPending', { length: schoolsPending.length })}</h2>}>
              <SchoolList schools={schoolsPending} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
            <Collapse.Panel key={3} header={<h2>{t('schools.headerRejected', { length: schoolsRejected.length })}</h2>}>
              <SchoolList schools={schoolsRejected} viewSchool={setViewing} leaveSchool={leaveSchool} />
            </Collapse.Panel>
          </Collapse>
        </div>
      )}
      <BrowseSchoolsModal
        visible={isBrowseOpen}
        schools={publicSchools}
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
