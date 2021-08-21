import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch, userActions, schoolActions, teacherActions } from '../store';
import { UserType } from '../types/User';
import api from '../api';
import FormaLoading from '../components/FormaLoading';
import DetectLanguage from '../components/DetectLanguage';
import Authentication from './Authentication';
import Dashboard from './Dashboard';
import styles from '../scss/App.module.scss';

const App = () => {
  const dispatch = useDispatch();
  const { token, isLoggedIn } = useSelector((state) => state.user);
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
        dispatch(userActions.reset());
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
        {isLoggedIn ? <Dashboard /> : <Authentication />}
      </DetectLanguage>
    </div>
  );
};

export default App;
