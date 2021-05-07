import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import Home from './Home';

const Dashboard = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/home" component={Home} />
        <Route path="/" render={() => <Redirect to="/home" />} />
      </Switch>
    </BrowserRouter>
  );
};

export default Dashboard;
