import React from 'react';
import { BrowserRouter, Link, Redirect, Route, Switch } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from 'antd';
import { BankOutlined, LogoutOutlined, SettingOutlined, TableOutlined, TeamOutlined } from '@ant-design/icons';
import { useDispatch, useSelector, userActions, schoolActions, teacherActions } from '../../store';
import { LanguageSelector } from '../../components';
import flogo from '../../assets/images/logo.png';
import Schedule from './Schedule/Schedule';
import Schools from './Schools/Schools';
import Settings from './Settings/Settings';
import Setup from './Setup/Setup';
import Skills from './Skills/Skills';
import Teachers from './Teachers/Teachers';
import classes from '../../scss/App.module.scss';
import mainScreenClasses from '../../scss/MainScreen.module.scss';

const Dashboard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user, isSetupFinished, isSchoolAccount, isTeacherAccount } = useSelector((state) => state.user);

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(schoolActions.reset());
    dispatch(teacherActions.reset());
  };

  return (
    <div className={classes.container}>
      <BrowserRouter>
        {isSetupFinished ? (
          <Layout className={mainScreenClasses.wholeLayout}>
            <Layout.Sider className={mainScreenClasses.Sider}>
              <div className={mainScreenClasses.leftMenu}>
                <div className={mainScreenClasses.dropdownBox}><LanguageSelector /></div>
                <BankOutlined className={mainScreenClasses.schoolIcon} />
                <div className={mainScreenClasses.leftMenuTextArea}>
                  <div className={mainScreenClasses.leftMenuTextPrime}>
                    {user.firstName} {user.lastName}
                  </div>
                  <div className={mainScreenClasses.leftMenuTextSecondary}>
                    {isSchoolAccount && t('sidebar.schoolAccount')}
                    {isTeacherAccount && t('sidebar.teacherAccount')}
                  </div>
                </div>
                <nav className={mainScreenClasses.menuGroup}>
                  <Link to="/schedule" className={mainScreenClasses.menuItem}>
                    <TableOutlined className={mainScreenClasses.smallIcon} />
                    {t('sidebar.schedule')}
                  </Link>
                  {isSchoolAccount && (
                    <Link to="/teachers" className={mainScreenClasses.menuItem}>
                      <TeamOutlined className={mainScreenClasses.smallIcon} />
                      {t('sidebar.teachers')}
                    </Link>
                  )}
                  {isTeacherAccount && (
                    <Link to="/skills" className={mainScreenClasses.menuItem}>
                      <SettingOutlined className={mainScreenClasses.smallIcon} />
                      {t('sidebar.skills')}
                    </Link>
                  )}
                  {isTeacherAccount && (
                    <Link to="/schools" className={mainScreenClasses.menuItem}>
                      <SettingOutlined className={mainScreenClasses.smallIcon} />
                      {t('sidebar.schools')}
                    </Link>
                  )}
                  <Link to="/settings" className={mainScreenClasses.menuItem}>
                    <SettingOutlined className={mainScreenClasses.smallIcon} />
                    {t('sidebar.settings')}
                  </Link>
                  <div className={mainScreenClasses.menuItem} onClick={logout}>
                    <LogoutOutlined className={mainScreenClasses.smallIcon} />
                    {t('sidebar.logout')}
                  </div>
                </nav>
              </div>
            </Layout.Sider>
            <Layout className={mainScreenClasses.MainContent}>
              <Layout.Header className={mainScreenClasses.Header}>
                <div className={mainScreenClasses.Header}>
                  <Link to="/schedule">
                    <img className={mainScreenClasses.f_mini_logo} src={flogo} alt={t('general.logo')} />
                  </Link>
                  <div className={mainScreenClasses.headerText}>{t('general.forma')}</div>
                </div>
              </Layout.Header>
              {isSchoolAccount && (
                <Switch>
                  <Route exact path="/schedule" component={Schedule} />
                  <Route exact path="/teachers" component={Teachers} />
                  <Route exact path="/settings" component={Settings} />
                  <Route path="*" render={() => <Redirect to="/schedule" />} />
                </Switch>
              )}
              {isTeacherAccount && (
                <Switch>
                  <Route exact path="/schedule" component={Schedule} />
                  <Route exact path="/schools" component={Schools} />
                  <Route exact path="/skills" component={Skills} />
                  <Route exact path="/settings" component={Settings} />
                  <Route path="*" render={() => <Redirect to="/schedule" />} />
                </Switch>
              )}
            </Layout>
          </Layout>
        ) : (
          <Switch>
            <Route exact path="/setup" component={Setup} />
            <Route path="*" render={() => <Redirect to="/setup" />} />
          </Switch>
        )}
      </BrowserRouter>
    </div>
  );
};

export default Dashboard;
