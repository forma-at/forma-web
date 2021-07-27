import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import Signin from './Signin';
import Signup from './Signup';
import PasswordForgot from './PasswordForgot';
import PasswordReset from './PasswordReset';

const Authentication = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/signin" component={Signin} />
        <Route exact path="/signup" component={Signup} />
        <Route exact path="/password/forgot" component={PasswordForgot} />
        <Route exact path="/password/reset" component={PasswordReset} />
        <Route path="*" render={() => <Redirect to="/signin" />} />
      </Switch>
    </BrowserRouter>
  );
};

export default Authentication;
