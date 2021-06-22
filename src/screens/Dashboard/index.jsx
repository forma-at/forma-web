import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import { useSelector } from '../../store';
import { UserType } from '../../types/User';
import SchoolSchedule from './School/Schedule';
import SchoolTeachers from './School/Teachers';
import SchoolSettings from './School/Settings';
import TeacherSchedule from './Teacher/Schedule';
import TeacherSchools from './Teacher/Schools';
import TeacherSkills from './Teacher/Skills';
import TeacherSettings from './Teacher/Settings';

const Dashboard = () => {

  const { user } = useSelector(((state) => state.user));

  return (
    <BrowserRouter>
      {user.type === UserType.school ? (
        <Switch>
          <Route exact path="/schedule" component={SchoolSchedule} />
          <Route exact path="/teachers" component={SchoolTeachers} />
          <Route exact path="/settings" component={SchoolSettings} />
          <Route path="/" render={() => <Redirect to="/schedule" />} />
        </Switch>
      ) : (
        <Switch>
          <Route exact path="/schedule" component={TeacherSchedule} />
          <Route exact path="/schools" component={TeacherSchools} />
          <Route exact path="/skills" component={TeacherSkills} />
          <Route exact path="/settings" component={TeacherSettings} />
          <Route path="/" render={() => <Redirect to="/schedule" />} />
        </Switch>
      )}
    </BrowserRouter>
  );
};

export default Dashboard;
