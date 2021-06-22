import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import Schedule from './Schedule';
import Teachers from './Teachers';
import Settings from './Settings';

const School = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/schedule" component={Schedule} />
        <Route exact path="/teachers" component={Teachers} />
        <Route exact path="/settings" component={Settings} />
        <Route path="/" render={() => <Redirect to="/schedule" />} />
      </Switch>
    </BrowserRouter>
  );
};

export default School;
