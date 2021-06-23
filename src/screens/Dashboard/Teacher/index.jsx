import React from 'react';
import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom';
import Schedule from './Schedule';
import Schools from './Schools';
import Skills from './Skills';
import Settings from './Settings';

const Teacher = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/schedule" component={Schedule} />
        <Route exact path="/schools" component={Schools} />
        <Route exact path="/skills" component={Skills} />
        <Route exact path="/settings" component={Settings} />
        <Route path="/" render={() => <Redirect to="/schedule" />} />
      </Switch>
    </BrowserRouter>
  );
};

export default Teacher;
