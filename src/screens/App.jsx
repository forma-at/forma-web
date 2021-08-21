import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch, userActions, schoolActions, teacherActions } from '../store';
import { UserType } from '../types/User';
import api from '../api';
import { Loading } from '../components';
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
        dispatch(userActions.update({ user, school, teacher }));
        if (user.type === UserType.school) dispatch(schoolActions.update({ school }));
        if (user.type === UserType.teacher) dispatch(teacherActions.update({ teacher }));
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

  if (loading) return <Loading />;
  return (
    <div className={styles.app}>
      {isLoggedIn ? <Dashboard /> : <Authentication />}
    </div>
  );
};

export default App;
