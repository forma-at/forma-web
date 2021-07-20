import React from 'react';
import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom';
import { useSelector } from '../../../store';
import Schedule from './Schedule';
import Schools from './Schools';
import Skills from './Skills';
import Settings from './Settings';
import Setup from './Setup';

const Teacher = () => {
  const { isSetupFinished } = useSelector((state) => state.teacher);

  return (
    <BrowserRouter>
      {isSetupFinished ? (
        <Switch>
          <Route exact path="/schedule" component={Schedule} />
          <Route exact path="/schools" component={Schools} />
          <Route exact path="/skills" component={Skills} />
          <Route exact path="/settings" component={Settings} />
          <Route path="*" render={() => <Redirect to="/schedule" />} />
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

export default Teacher;
