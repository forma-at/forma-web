import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch, userActions, schoolActions, teacherActions } from '../store';
import { UserType } from '../types/User';
import api from '../api';
import DetectLanguage from '../components/DetectLanguage';
import Authentication from './Authentication';
import School from './Dashboard/School';
import Teacher from './Dashboard/Teacher';
import styles from '../scss/App.module.scss';
import FormaLoading from '../components/FormaLoading';

const App = () => {
  const dispatch = useDispatch();
  const { token, isLoggedIn } = useSelector((state) => state.user);
  const { isSchoolAccount } = useSelector((state) => state.school);
  const { isTeacherAccount } = useSelector((state) => state.teacher);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSelfData()
      .then((res) => {
        const { user, school, teacher } = res.data;
        dispatch(userActions.update({ user }));
        if (user.type === UserType.school) dispatch(schoolActions.init({ school }));
        if (user.type === UserType.teacher) dispatch(teacherActions.init({ teacher }));
      })
      .catch(() => {
        dispatch(userActions.logout());
        dispatch(schoolActions.reset());
        dispatch(teacherActions.reset());
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  if (loading) return <FormaLoading />;
  return (
    <div className={styles.app}>
      <DetectLanguage>
        {isLoggedIn ? (
          <>
            {isSchoolAccount && <School />}
            {isTeacherAccount && <Teacher />}
          </>
        ) : (
          <Authentication />
        )}
      </DetectLanguage>
    </div>
  );
};

export default App;
