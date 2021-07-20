import React from 'react';
import { useDispatch, userActions, useSelector } from '../../../store';

const Setup = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const logout = () => dispatch(userActions.logout());

  return (
    <div>
      <p>{user.email} ({user.type}) - setup</p>
      <button type="button" onClick={logout}>Log out</button>
    </div>
  );
};

export default Setup;
