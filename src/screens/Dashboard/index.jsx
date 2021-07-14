import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import Home from './Home';
import SettingsSchool from './SettingsSchool';
import TeacherApprove from './TeacherApprove';

const Dashboard = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/home" component={Home} />
        <Route exact path="/home/settings" component={SettingsSchool} />
        <Route exact path="/home/teachers" component={TeacherApprove} />
        <Route path="/" render={() => <Redirect to="/home" />} />
      </Switch>
    </BrowserRouter>
  );
};

export default Dashboard;
