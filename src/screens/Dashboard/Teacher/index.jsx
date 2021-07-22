import React from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Redirect, Route, Switch, Link } from 'react-router-dom';
import classes from '../../../scss/App.module.scss';
import { useDispatch, useSelector, teacherActions, userActions } from '../../../store';
import Schedule from './Schedule';
import Schools from './Schools';
import Skills from './Skills';
import Settings from './Settings';
import Setup from './Setup';

const Teacher = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { isSetupFinished } = useSelector((state) => state.teacher);

  const logout = () => {
    dispatch(userActions.logout());
    dispatch(teacherActions.reset());
  };

  return (
    <div className={classes.container}>
      <BrowserRouter>
        <aside className={classes.sidebar}>
          <p className={classes.name}>{user.firstName} {user.lastName}</p>
          <p className={classes.title}>{t('dashboard.account.teacher')}</p>
          <nav className={classes.navigation}>
            <Link to="/schedule">{t('dashboard.pages.schedule')}</Link>
            <Link to="/schools">{t('dashboard.pages.schools')}</Link>
            <Link to="/skills">{t('dashboard.pages.skills')}</Link>
            <Link to="/settings">{t('dashboard.pages.settings')}</Link>
            <button type="button" onClick={logout}>{t('dashboard.logout')}</button>
          </nav>
        </aside>
        <main className={classes.content}>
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
        </main>
      </BrowserRouter>
    </div>
  );
};

export default Teacher;
