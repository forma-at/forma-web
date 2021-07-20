import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import { useSelector } from '../../../store';
import Schedule from './Schedule';
import Teachers from './Teachers';
import Settings from './Settings';
import Setup from './Setup';

const School = () => {
  const { isSetupFinished } = useSelector((state) => state.school);

  return (
    <BrowserRouter>
      {isSetupFinished ? (
        <Switch>
          <Route exact path="/schedule" component={Schedule} />
          <Route exact path="/teachers" component={Teachers} />
          <Route exact path="/settings" component={Settings} />
          <Route path="/" render={() => <Redirect to="/schedule" />} />
        </Switch>
      ) : (
        <Switch>
          <Route exact path="/setup" component={Setup} />
          <Route path="/" render={() => <Redirect to="/setup" />} />
        </Switch>
      )}
    </BrowserRouter>
  );
};

export default School;
