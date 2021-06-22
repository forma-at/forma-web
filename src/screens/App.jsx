import React, { useEffect } from 'react';
import { useSelector, useDispatch, userActions } from '../store';
import api from '../api';
import DetectLanguage from '../components/DetectLanguage';
import Authentication from './Authentication';
import Dashboard from './Dashboard';
import styles from '../scss/App.module.scss';

const App = () => {
  const dispatch = useDispatch();
  const { userId, user } = useSelector((state) => state.user);

  useEffect(() => {
    api.getUser(userId)
      .then((res) => {
        dispatch(userActions.update({ user: res.data.user }));
      })
      .catch(() => {
        dispatch(userActions.logout());
      });
  }, [userId]);

  return (
    <div className={styles.app}>
      <DetectLanguage>
        {user ? <Dashboard /> : <Authentication />}
      </DetectLanguage>
    </div>
  );
};

export default App;
