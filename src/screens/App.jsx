import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch, userActions } from '../store';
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
  const { userId, user } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getUser(userId)
      .then((res) => {
        dispatch(userActions.update({ user: res.data.user }));
      })
      .catch(() => {
        dispatch(userActions.logout());
      })
      .finally(() => {
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <FormaLoading />;
  return (
    <div className={styles.app}>
      <DetectLanguage>
        {user ? user.type === UserType.school ? (
          <School />
        ) : (
          <Teacher />
        ) : (
          <Authentication />
        )}
      </DetectLanguage>
    </div>
  );
};

export default App;
