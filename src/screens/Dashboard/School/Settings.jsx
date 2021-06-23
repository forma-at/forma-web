import React from 'react';
import { useDispatch, useSelector, userActions } from '../../../store';

const Settings = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const logout = () => dispatch(userActions.logout());

  return (
    <div>
      <p>{user.email} ({user.type}) - settings</p>
      <button type="button" onClick={logout}>Log out</button>
    </div>
  );
};

export default Settings;
