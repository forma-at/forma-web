import React from 'react';
import { useDispatch, useSelector, userActions } from '../../../store';

const Skills = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const logout = () => dispatch(userActions.logout());

  return (
    <div>
      <p>{user.email} ({user.type}) - skills</p>
      <button type="button" onClick={logout}>Log out</button>
    </div>
  );
};

export default Skills;
