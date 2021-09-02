import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch, userActions, membershipsActions } from '../store';
import api from '../api';
import { Loading } from '../components';
import Authentication from './Authentication';
import Dashboard from './Dashboard';

const App = () => {
  const dispatch = useDispatch();
  const { token, isLoggedIn } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSelfData()
      .then((res) => {
        const { user, school, teacher } = res.data;
        dispatch(userActions.init({ user, school, teacher }));
      })
      .catch(() => {
        dispatch(userActions.reset());
        dispatch(membershipsActions.reset());
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  if (loading) {
    return <Loading />;
  } else if (isLoggedIn) {
    return <Dashboard />;
  } else {
    return <Authentication />;
  }
};

export default App;
